#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const FIXTURES_DIR = path.join(__dirname, "fixtures");
const TREE_PATH = path.join(REPO_ROOT, "skill", "tree.json");

const FALLBACK_LEAF = "playbooks/_first-principles-fallback.md";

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

function resolveLeaf(tree, expectedLeaf) {
  if (typeof expectedLeaf !== "string" || !expectedLeaf.trim()) return null;
  const raw = expectedLeaf.trim().replace(/^\/+/, "");
  const withPlaybooks = raw.startsWith("playbooks/") ? raw : `playbooks/${raw}`;
  if (raw === FALLBACK_LEAF || withPlaybooks === FALLBACK_LEAF) {
    return {
      id: "_first-principles-fallback",
      path: FALLBACK_LEAF,
      pillar: null,
      file_types: [],
      isFallback: true,
    };
  }
  const asId = raw.replace(/^playbooks\//, "").replace(/\.md$/, "");

  return (
    tree.leaves.find(
      (leaf) =>
        leaf.path === raw ||
        leaf.path === withPlaybooks ||
        leaf.id === asId
    ) || null
  );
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

function validateTreeLeaves(tree) {
  let treeFailures = 0;

  for (const leaf of tree.leaves) {
    const leafErrs = [];
    if (!Array.isArray(leaf.file_types)) {
      leafErrs.push("tree.json leaf missing `file_types` array");
    } else if (leaf.file_types.some((ft) => typeof ft !== "string" || !ft.trim())) {
      leafErrs.push("tree.json leaf `file_types` must contain only non-empty strings");
    }

    const leafOnDisk = path.join(REPO_ROOT, "skill", leaf.path || "");
    if (!leaf.path || !fs.existsSync(leafOnDisk)) {
      leafErrs.push(`Leaf file missing on disk: skill/${leaf.path}`);
    } else {
      const normalized = fs.readFileSync(leafOnDisk, "utf8").replace(/\r\n/g, "\n");
      if (!/^##\s+Line-Level & Implementation Checks\s*$/m.test(normalized)) {
        leafErrs.push("Missing mandatory heading `## Line-Level & Implementation Checks`");
      }
      if (Array.isArray(leaf.file_types) && leaf.file_types.length > 0) {
        if (!/^##\s+Verification Commands\s*$/m.test(normalized)) {
          leafErrs.push("Missing mandatory heading `## Verification Commands` (required when `file_types` is non-empty)");
        }
      }
    }

    if (leafErrs.length > 0) {
      treeFailures++;
      console.error(`[FAIL] leaf ${leaf.path || leaf.id || "<unknown>"}`);
      for (const e of leafErrs) {
        console.error(`  - ${e}`);
      }
    }
  }

  console.log(
    `Validated ${tree.leaves.length} tree leaf/leaves (file_types + sections): ${tree.leaves.length - treeFailures} passed, ${treeFailures} failed.`
  );
  return treeFailures;
}

function main() {
  if (!fs.existsSync(TREE_PATH)) {
    console.error(`ERROR: Missing ${path.relative(REPO_ROOT, TREE_PATH)}. Run \`node cli/bin/car-audit.js index\` first.`);
    process.exit(1);
  }

  let tree;
  try {
    tree = JSON.parse(fs.readFileSync(TREE_PATH, "utf8"));
  } catch (err) {
    console.error(`ERROR: Failed to parse skill/tree.json: ${err.message}`);
    process.exit(1);
  }

  if (!Array.isArray(tree.pillars) || !Array.isArray(tree.leaves)) {
    console.error("ERROR: skill/tree.json is missing required `pillars` or `leaves` arrays.");
    process.exit(1);
  }

  const treeFailures = validateTreeLeaves(tree);
  const validPillars = new Set(tree.pillars.map((p) => p.id));

  if (!fs.existsSync(FIXTURES_DIR)) {
    console.error(`ERROR: Missing fixtures directory at ${FIXTURES_DIR}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(FIXTURES_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();

  if (files.length < 7) {
    console.error(`ERROR: Expected at least 7 eval fixtures in evals/fixtures/, found ${files.length}.`);
    process.exit(1);
  }

  let failures = 0;

  for (const file of files) {
    const fullPath = path.join(FIXTURES_DIR, file);
    const content = fs.readFileSync(fullPath, "utf8");
    const parsed = parseFrontmatter(content);
    const errs = [];

    if (parsed.error) {
      errs.push(parsed.error);
    } else {
      const { data, body } = parsed;

      const hasExpectedLeaf = typeof data.expected_leaf === "string" && data.expected_leaf.trim().length > 0;
      const hasExpectedLeaves = Array.isArray(data.expected_leaves);
      const resolvedLeaves = [];

      if (!hasExpectedLeaf && !hasExpectedLeaves) {
        errs.push("Missing or invalid `expected_leaf` (string) or `expected_leaves` (non-empty array)");
      } else if (hasExpectedLeaf && hasExpectedLeaves) {
        errs.push("Specify either `expected_leaf` or `expected_leaves`, not both");
      } else if (hasExpectedLeaf) {
        const matchedLeaf = resolveLeaf(tree, data.expected_leaf);
        if (!matchedLeaf) {
          errs.push(`\`expected_leaf\` "${data.expected_leaf}" does not resolve to any leaf in skill/tree.json`);
        } else {
          resolvedLeaves.push(matchedLeaf);
        }
      } else {
        if (
          data.expected_leaves.length === 0 ||
          data.expected_leaves.some((l) => typeof l !== "string" || !l.trim())
        ) {
          errs.push("`expected_leaves` must be a non-empty array of leaf path strings");
        } else {
          for (const leafSpec of data.expected_leaves) {
            const matchedLeaf = resolveLeaf(tree, leafSpec);
            if (!matchedLeaf) {
              errs.push(`\`expected_leaves\` entry "${leafSpec}" does not resolve to any leaf in skill/tree.json`);
            } else {
              resolvedLeaves.push(matchedLeaf);
            }
          }
        }
      }

      const allFallback = resolvedLeaves.length > 0 && resolvedLeaves.every((l) => l.isFallback);

      if (typeof data.expected_pillar !== "string" || !data.expected_pillar) {
        errs.push("Missing or invalid `expected_pillar` (string required)");
      } else if (
        !validPillars.has(data.expected_pillar) &&
        !(allFallback && data.expected_pillar === "fallback")
      ) {
        errs.push(`\`expected_pillar\` "${data.expected_pillar}" not found in skill/tree.json pillars`);
      }

      for (const matchedLeaf of resolvedLeaves) {
        const leafOnDisk = path.join(REPO_ROOT, "skill", matchedLeaf.path);
        if (!fs.existsSync(leafOnDisk)) {
          errs.push(`Resolved leaf file missing on disk: skill/${matchedLeaf.path}`);
        }
      }

      if (resolvedLeaves.length > 0 && data.expected_pillar && !allFallback) {
        if (hasExpectedLeaf) {
          const single = resolvedLeaves[0];
          if (!single.isFallback && single.pillar !== data.expected_pillar) {
            errs.push(
              `Pillar mismatch: \`expected_pillar\` is "${data.expected_pillar}" but leaf "${single.path}" belongs to "${single.pillar}"`
            );
          }
        } else if (hasExpectedLeaves) {
          const nonFallback = resolvedLeaves.filter((l) => !l.isFallback);
          if (nonFallback.length > 0 && !nonFallback.some((l) => l.pillar === data.expected_pillar)) {
            errs.push(
              `Pillar mismatch: \`expected_pillar\` "${data.expected_pillar}" does not match any leaf in \`expected_leaves\``
            );
          }
        }
      }

      if (typeof data.expected_file === "string" && data.expected_file.trim() && resolvedLeaves.length > 0 && !allFallback) {
        const anyMatch = resolvedLeaves.some((leaf) => {
          const ftList = Array.isArray(leaf.file_types) ? leaf.file_types : [];
          return ftList.some((pat) => matchesFileType(data.expected_file, pat));
        });
        if (!anyMatch) {
          const leavesDesc = resolvedLeaves.map((l) => l.path).join(", ");
          errs.push(
            `\`expected_file\` "${data.expected_file}" does not match any \`file_types\` pattern on [${leavesDesc}]`
          );
        }
      }

      if (typeof data.expected_blocker !== "boolean") {
        errs.push("`expected_blocker` must be a boolean (`true` or `false`)");
      }

      if (
        !Array.isArray(data.expected_categories) ||
        data.expected_categories.length === 0 ||
        data.expected_categories.some((c) => typeof c !== "string" || !c.trim())
      ) {
        errs.push("`expected_categories` must be a non-empty array of category strings");
      }

      const trimmedBody = body.trim();
      const nonEmptyLines = trimmedBody.split("\n").filter((l) => l.trim().length > 0);
      if (trimmedBody.length < 250 || nonEmptyLines.length < 5) {
        errs.push(`Fixture body too short (${nonEmptyLines.length} lines, ${trimmedBody.length} chars; need >= 5 lines and >= 250 chars)`);
      }
      if (!/^#\s+\S+/m.test(trimmedBody)) {
        errs.push("Fixture body missing top-level `# <Title>` heading");
      }
      if (!/^##\s+\S+/m.test(trimmedBody) && !/^-\s+\S+/m.test(trimmedBody)) {
        errs.push("Fixture body missing structured `## <Section>` headings or `- ` items");
      }
    }

    if (errs.length > 0) {
      failures++;
      console.error(`[FAIL] ${file}`);
      for (const e of errs) {
        console.error(`  - ${e}`);
      }
    } else {
      const targetDesc = parsed.data.expected_leaf || parsed.data.expected_leaves.join(", ");
      console.log(`[PASS] ${file} -> ${targetDesc} (blocker=${parsed.data.expected_blocker})`);
    }
  }

  console.log(`\nValidated ${files.length} eval fixture(s): ${files.length - failures} passed, ${failures} failed.`);
  process.exit(failures > 0 || treeFailures > 0 ? 1 : 0);
}

main();