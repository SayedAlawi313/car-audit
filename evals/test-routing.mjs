#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { detectOverlays, titleCase } = require("../cli/lib/router.js");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const FIXTURES_DIR = path.join(__dirname, "fixtures");
const ROUTING_MAP_PATH = path.join(REPO_ROOT, "skill", "routing-map.json");
const TREE_PATH = path.join(REPO_ROOT, "skill", "tree.json");
const FALLBACK_LEAF = "playbooks/_first-principles-fallback.md";

const EXPECTED_OVERLAYS = {
  "03-flawed-payment-api.md": ["overlays/security.md", "overlays/data-integrity.md"],
  "04-flawed-agent-skill.md": ["overlays/security.md"],
};

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "has", "have",
  "in", "into", "is", "it", "its", "of", "on", "or", "per", "that", "the", "this",
  "to", "via", "with", "all", "any", "can", "do", "if", "no", "not", "only", "up",
  "use", "used", "using", "when", "will", "without", "plan", "draft", "spec",
  "eval", "fixture", "flawed", "clean", "baseline", "overhaul", "system", "systems",
]);

function stripInlineComment(raw) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "\\" && inDouble) {
      i++;
      continue;
    }
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
    } else if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
    } else if (ch === "#" && !inSingle && !inDouble) {
      if (i === 0 || /\s/.test(raw[i - 1])) {
        return raw.slice(0, i).trim();
      }
    }
  }
  return raw.trim();
}

function parseScalar(raw) {
  const val = stripInlineComment(raw);
  if (val === "true") return true;
  if (val === "false") return false;
  if (
    (val.startsWith('"') && val.endsWith('"')) ||
    (val.startsWith("'") && val.endsWith("'"))
  ) {
    return val.slice(1, -1);
  }
  return val;
}

function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { error: "Missing leading YAML frontmatter delimiter (`---`)" };
  }
  const closeMatch = normalized.slice(4).match(/\n---(?:\n|$)/);
  if (!closeMatch) {
    return { error: "Missing closing YAML frontmatter delimiter (`---`)" };
  }

  const endIdx = 4 + closeMatch.index;
  const rawYaml = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + closeMatch[0].length);
  const data = {};
  const lines = rawYaml.split("\n");

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) {
      return { error: `Malformed YAML frontmatter line: ${line}` };
    }
    const key = line.slice(0, colonIdx).trim();
    const rest = stripInlineComment(line.slice(colonIdx + 1));

    if (rest.startsWith("[") && rest.endsWith("]")) {
      const inner = rest.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(",").map((s) => String(parseScalar(s)).trim()).filter(Boolean)
        : [];
    } else if (rest === "") {
      const arr = [];
      while (i + 1 < lines.length && /^\s*-\s+/.test(lines[i + 1])) {
        i++;
        arr.push(String(parseScalar(lines[i].replace(/^\s*-\s+/, ""))).trim());
      }
      data[key] = arr;
    } else {
      data[key] = parseScalar(rest);
    }
  }

  return { data, body };
}

function globToRegExp(pattern) {
  let regex = "";
  let i = 0;
  while (i < pattern.length) {
    const ch = pattern[i];
    if (ch === "*") {
      if (pattern[i + 1] === "*") {
        if (pattern[i + 2] === "/") {
          regex += "(?:.*/)?";
          i += 3;
          continue;
        }
        regex += ".*";
        i += 2;
        continue;
      }
      regex += pattern.includes("/") ? "[^/]*" : ".*";
      i++;
    } else if (ch === "?") {
      regex += "[^/]";
      i++;
    } else if ("\\^$.|+()[]{}".includes(ch)) {
      regex += "\\" + ch;
      i++;
    } else {
      regex += ch;
      i++;
    }
  }
  return new RegExp(`^${regex}$`, "i");
}

function matchesFileType(filePath, pattern) {
  const normFile = String(filePath || "").trim().replace(/\\/g, "/").replace(/^\.\//, "");
  const normPat = String(pattern || "").trim().replace(/\\/g, "/").replace(/^\.\//, "");
  if (!normFile || !normPat) return false;
  const target = normPat.includes("/") ? normFile : path.posix.basename(normFile);
  return globToRegExp(normPat).test(target);
}

function normalizeLeafKey(leafSpec) {
  const raw = String(leafSpec || "").trim().replace(/^\/+/, "");
  if (raw === FALLBACK_LEAF || `playbooks/${raw}` === FALLBACK_LEAF) {
    return FALLBACK_LEAF;
  }
  return raw.startsWith("playbooks/") ? raw : `playbooks/${raw}`;
}

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
}

function buildPatternFrequencies(leaves) {
  const freq = new Map();
  for (const leaf of leaves) {
    for (const pat of leaf.file_types || []) {
      const key = pat.toLowerCase();
      freq.set(key, (freq.get(key) || 0) + 1);
    }
  }
  return freq;
}

function extractFixtureSignals(body, expectedFile) {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const titleLine = lines.find((l) => /^#\s+/.test(l)) || "";
  const headingLines = lines.filter((l) => /^#{1,3}\s+/.test(l)).join(" ");
  const titleText = titleLine.replace(/^#+\s+/, "");
  const headingsText = headingLines.replace(/^#+\s+/gm, "");

  return {
    expectedFile: expectedFile || "",
    titleLower: titleText.toLowerCase(),
    headingsLower: headingsText.toLowerCase(),
    bodyLower: body.toLowerCase(),
    titleTokens: new Set(tokenize(titleText)),
    headingTokens: new Set(tokenize(headingsText)),
    bodyTokens: new Set(tokenize(body)),
    fileTokens: new Set(tokenize(expectedFile || "")),
  };
}

function scoreLeaf(leaf, signals, patternFreq) {
  let score = 0;

  // 1. Deterministic file_types glob matching weighted by pattern specificity
  if (signals.expectedFile && Array.isArray(leaf.file_types)) {
    let bestFileScore = 0;
    let matchCount = 0;
    for (const pat of leaf.file_types) {
      if (matchesFileType(signals.expectedFile, pat)) {
        matchCount++;
        const freq = patternFreq.get(pat.toLowerCase()) || 1;
        const isExactName = !pat.includes("*") && !pat.includes("?");
        const isKeywordGlob = /^\*[^.*]+\*$/.test(pat);
        let patScore = 14 / Math.sqrt(freq);
        if (isExactName) patScore += 10;
        else if (isKeywordGlob) patScore += 6;
        if (patScore > bestFileScore) bestFileScore = patScore;
      }
    }
    if (matchCount > 0) {
      score += bestFileScore + Math.min(3, (matchCount - 1) * 1.5);
    }
  }

  // 2. Leaf title & slug tokens
  const leafSlug = (leaf.id || "").split("/").pop() || "";
  const titleAndSlugTokens = new Set([
    ...tokenize(leaf.title),
    ...tokenize(leafSlug),
  ]);
  for (const tok of titleAndSlugTokens) {
    if (signals.titleTokens.has(tok) || signals.fileTokens.has(tok)) {
      score += 6;
    } else if (signals.headingTokens.has(tok)) {
      score += 4.5;
    } else if (signals.bodyTokens.has(tok)) {
      score += 2;
    }
  }

  // 3. Tag matching (full phrase + sub-tokens)
  for (const tag of leaf.tags || []) {
    const phrase = tag.toLowerCase().replace(/-/g, " ");
    const hyphenPhrase = tag.toLowerCase();
    if (
      signals.titleLower.includes(phrase) ||
      signals.titleLower.includes(hyphenPhrase) ||
      signals.headingsLower.includes(phrase)
    ) {
      score += 8;
    } else if (
      signals.bodyLower.includes(phrase) ||
      signals.bodyLower.includes(hyphenPhrase)
    ) {
      score += 5;
    } else {
      for (const subTok of tokenize(tag)) {
        if (signals.titleTokens.has(subTok) || signals.fileTokens.has(subTok)) {
          score += 3;
        } else if (signals.headingTokens.has(subTok)) {
          score += 2;
        } else if (signals.bodyTokens.has(subTok)) {
          score += 1;
        }
      }
    }
  }

  // 4. Covers description overlap
  for (const tok of tokenize(leaf.covers)) {
    if (signals.titleTokens.has(tok)) {
      score += 2;
    } else if (signals.headingTokens.has(tok)) {
      score += 1.5;
    } else if (signals.bodyTokens.has(tok)) {
      score += 0.7;
    }
  }

  // 5. Subdomain hint
  for (const tok of tokenize(leaf.subdomain)) {
    if (signals.titleTokens.has(tok) || signals.headingTokens.has(tok)) {
      score += 1.5;
    } else if (signals.bodyTokens.has(tok)) {
      score += 0.5;
    }
  }

  return Number(score.toFixed(2));
}

export function loadCatalog(catalogInput = null, treeInput = undefined) {
  let sourcePath = ROUTING_MAP_PATH;
  let parsed = catalogInput;

  if (!parsed) {
    sourcePath = fs.existsSync(ROUTING_MAP_PATH) ? ROUTING_MAP_PATH : TREE_PATH;
    if (!fs.existsSync(sourcePath)) {
      console.error("ERROR: Neither skill/routing-map.json nor skill/tree.json exists.");
      process.exit(1);
    }
    parsed = JSON.parse(fs.readFileSync(sourcePath, "utf8"));
  }

  let treeObj = treeInput;
  if (treeObj === undefined && fs.existsSync(TREE_PATH)) {
    try {
      treeObj = JSON.parse(fs.readFileSync(TREE_PATH, "utf8"));
    } catch {
      treeObj = null;
    }
  }

  const treeById = new Map();
  if (treeObj && Array.isArray(treeObj.leaves)) {
    for (const tl of treeObj.leaves) {
      if (tl && tl.id) treeById.set(tl.id, tl);
    }
  }

  const rawLeaves = Array.isArray(parsed) ? parsed : parsed.leaves;
  if (!Array.isArray(rawLeaves) || rawLeaves.length === 0) {
    if (!catalogInput) {
      console.error(`ERROR: ${path.relative(REPO_ROOT, sourcePath)} contains no leaves.`);
      process.exit(1);
    }
    throw new Error("Catalog contains no leaves.");
  }

  const leaves = rawLeaves.map((entry) => {
    if (Array.isArray(entry)) {
      const id = String(entry[0] || "").trim();
      const parts = id.split("/").filter(Boolean);
      const slug = parts[parts.length - 1] || id;
      const treeMeta = treeById.get(id);
      return {
        id,
        path: `playbooks/${id}.md`,
        pillar: parts[0] || "",
        subdomain: parts[1] || "",
        title: (treeMeta && treeMeta.title) || titleCase(slug),
        covers: (treeMeta && treeMeta.covers) || "",
        tags: Array.isArray(entry[1]) ? entry[1].map((t) => String(t).trim()).filter(Boolean) : [],
        file_types: Array.isArray(entry[2]) ? entry[2].map((f) => String(f).trim()).filter(Boolean) : [],
      };
    }

    const rawPath = entry.path ? String(entry.path).trim() : "";
    const id = String(entry.id || rawPath.replace(/^playbooks\//, "").replace(/\.md$/, "")).trim();
    const parts = id.split("/").filter(Boolean);
    const slug = parts[parts.length - 1] || id;
    const treeMeta = treeById.get(id);
    return {
      ...entry,
      id,
      path: rawPath || `playbooks/${id}.md`,
      pillar: entry.pillar || parts[0] || "",
      subdomain: entry.subdomain || parts[1] || "",
      title: entry.title || (treeMeta && treeMeta.title) || titleCase(slug),
      covers: entry.covers || (treeMeta && treeMeta.covers) || "",
      tags: Array.isArray(entry.tags) ? entry.tags : [],
      file_types: Array.isArray(entry.file_types) ? entry.file_types : [],
    };
  });

  return { sourcePath, version: parsed.v || 1, leaves };
}

function parseTopKArg() {
  const arg = process.argv.find((a) => a.startsWith("--top-k="));
  if (arg) {
    const val = Number(arg.split("=")[1]);
    if (Number.isInteger(val) && val > 0) return val;
  }
  if (process.env.TOP_K) {
    const val = Number(process.env.TOP_K);
    if (Number.isInteger(val) && val > 0) return val;
  }
  return 5;
}

function main() {
  const topK = parseTopKArg();
  const fallbackThreshold = 14;
  const { sourcePath, version, leaves } = loadCatalog();
  const patternFreq = buildPatternFrequencies(leaves);

  const files = fs
    .readdirSync(FIXTURES_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();

  console.log(
    `Loaded ${leaves.length} leaves from ${path.relative(REPO_ROOT, sourcePath)} (format v${version}, top-K=${topK}, fallbackThreshold=${fallbackThreshold})\n`
  );

  let passed = 0;
  let failed = 0;

  for (const file of files) {
    const content = fs.readFileSync(path.join(FIXTURES_DIR, file), "utf8");
    const parsed = parseFrontmatter(content);
    if (parsed.error) {
      failed++;
      console.error(`[FAIL] ${file}: ${parsed.error}`);
      continue;
    }

    const { data, body } = parsed;
    const signals = extractFixtureSignals(body, data.expected_file);
    const ranked = leaves
      .map((leaf) => ({
        path: leaf.path,
        score: scoreLeaf(leaf, signals, patternFreq),
      }))
      .sort((a, b) => b.score - a.score || a.path.localeCompare(b.path));

    const attachedOverlays = detectOverlays(
      data.expected_file ? [data.expected_file] : [],
      body,
      2
    );
    const attachedPaths = attachedOverlays.map((o) => o.path);

    const overlayErrors = [];
    if (attachedOverlays.length > 2) {
      overlayErrors.push(`attached ${attachedOverlays.length} overlays (cap <= 2)`);
    }
    for (const oPath of attachedPaths) {
      if (!fs.existsSync(path.join(REPO_ROOT, "skill", oPath))) {
        overlayErrors.push(`overlay missing on disk: skill/${oPath}`);
      }
    }
    if (EXPECTED_OVERLAYS[file]) {
      for (const reqOverlay of EXPECTED_OVERLAYS[file]) {
        if (!attachedPaths.includes(reqOverlay)) {
          overlayErrors.push(
            `expected overlay ${reqOverlay} (got [${attachedPaths.join(", ")}])`
          );
        }
      }
    }

    const overlayNote = attachedPaths.length ? ` | overlays=[${attachedPaths.join(", ")}]` : "";
    const expectedList = Array.isArray(data.expected_leaves)
      ? data.expected_leaves.map(normalizeLeafKey)
      : [normalizeLeafKey(data.expected_leaf)];

    if (expectedList.length === 1 && expectedList[0] === FALLBACK_LEAF) {
      const top = ranked[0];
      if (top.score < fallbackThreshold && overlayErrors.length === 0) {
        passed++;
        console.log(
          `[PASS] ${file} -> fallback triggered (topScore=${top.score} < ${fallbackThreshold}, nearest=${top.path})${overlayNote}`
        );
      } else {
        failed++;
        if (top.score >= fallbackThreshold) {
          console.error(
            `[FAIL] ${file} -> expected fallback (< ${fallbackThreshold}), but top leaf ${top.path} scored ${top.score}`
          );
        }
        if (overlayErrors.length > 0) {
          console.error(`[FAIL] ${file} -> overlay check failed: ${overlayErrors.join("; ")}`);
        }
      }
      continue;
    }

    const effectiveK = Math.max(topK, expectedList.length);
    const missing = [];
    const hitDetails = [];

    for (const targetPath of expectedList) {
      const idx = ranked.findIndex((r) => r.path === targetPath);
      const rank = idx === -1 ? -1 : idx + 1;
      const score = idx === -1 ? 0 : ranked[idx].score;
      hitDetails.push(`${targetPath.replace(/^playbooks\//, "")}@#${rank}(${score})`);
      if (rank === -1 || rank > effectiveK) {
        missing.push({ targetPath, rank, score });
      }
    }

    if (missing.length === 0 && overlayErrors.length === 0) {
      passed++;
      console.log(`[PASS] ${file} -> recall@${effectiveK}=100% [${hitDetails.join(", ")}]${overlayNote}`);
    } else {
      failed++;
      if (missing.length > 0) {
        const topPreview = ranked
          .slice(0, 3)
          .map((r, i) => `#${i + 1} ${r.path.replace(/^playbooks\//, "")}(${r.score})`)
          .join(", ");
        console.error(
          `[FAIL] ${file} -> missed top-${effectiveK}: ${missing
            .map((m) => `${m.targetPath}@#${m.rank}(${m.score})`)
            .join(", ")} | top3: [${topPreview}]`
        );
      }
      if (overlayErrors.length > 0) {
        console.error(`[FAIL] ${file} -> overlay check failed: ${overlayErrors.join("; ")}`);
      }
    }
  }

  console.log(`\nRouting Recall@${topK}: ${passed}/${files.length} fixtures passed, ${failed} failed.`);
  process.exit(failed > 0 ? 1 : 0);
}

const isEntrypoint =
  process.argv[1] &&
  fs.existsSync(process.argv[1]) &&
  fs.realpathSync(process.argv[1]) === fs.realpathSync(__filename);

if (isEntrypoint) {
  main();
}
