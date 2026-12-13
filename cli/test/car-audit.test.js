"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { execFileSync } = require("node:child_process");

const CLI_PATH = path.resolve(__dirname, "..", "bin", "car-audit.js");
const cli = require("../bin/car-audit.js");

function makeTempDir(prefix = "car-audit-test-") {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function runCli(args, cwd = process.cwd()) {
  try {
    const stdout = execFileSync(process.execPath, [CLI_PATH, ...args], {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"]
    });
    return { status: 0, stdout, stderr: "" };
  } catch (err) {
    return {
      status: err.status ?? 1,
      stdout: err.stdout ? err.stdout.toString() : "",
      stderr: err.stderr ? err.stderr.toString() : ""
    };
  }
}

function validLeafContent({ id, pillar, subdomain, tags = ["a", "b", "c", "d", "e"], fileTypes = ["*.ts"], extraBody = "" }) {
  const verificationSection = fileTypes.length > 0
    ? "\n## Verification Commands\n\n- `echo ok`\n"
    : "";
  return `---
id: ${id}
pillar: ${pillar}
subdomain: ${subdomain}
tags: [${tags.join(", ")}]
file_types: [${fileTypes.map((ft) => JSON.stringify(ft)).join(", ")}]
---

# Domain Playbook: Test Leaf

*Covers: Testing leaf validation and routing.*

## Map

- Scope check

## Simulate

- Failure trace

## Line-Level & Implementation Checks

- Check lines

## Typical Failures

- Typical failure

## Edge Cases

- Edge case

## Personas

- Auditor
${verificationSection}
## Learned Edge Cases

- Learned case
${extraBody}
`;
}

function createFixtureSkillRoot(baseDir, opts = {}) {
  const skillDir = path.join(baseDir, "skill");
  fs.mkdirSync(path.join(skillDir, "core"), { recursive: true });
  fs.mkdirSync(path.join(skillDir, "modes"), { recursive: true });
  fs.mkdirSync(path.join(skillDir, "catalogs"), { recursive: true });
  fs.mkdirSync(path.join(skillDir, "evolution"), { recursive: true });
  fs.mkdirSync(path.join(skillDir, "playbooks", "technology", "software", "backend"), { recursive: true });
  fs.mkdirSync(path.join(skillDir, "playbooks", "physical-world", "built-environment"), { recursive: true });

  if (opts.withDocs) {
    fs.mkdirSync(path.join(baseDir, "docs"), { recursive: true });
  }

  fs.writeFileSync(
    path.join(skillDir, "SKILL.md"),
    "---\nname: car-audit\ndescription: Test skill\n---\n\n# CAR Audit\n",
    "utf8"
  );
  fs.writeFileSync(path.join(skillDir, "modes", "audit-pipeline.md"), "# Audit Pipeline\n", "utf8");
  fs.writeFileSync(path.join(skillDir, "modes", "apply-mode.md"), "# Apply Mode\n", "utf8");
  fs.writeFileSync(path.join(skillDir, "modes", "retro-mode.md"), "# Retro Mode\n", "utf8");
  fs.writeFileSync(path.join(skillDir, "core", "report-spec.md"), "# Report Spec\n", "utf8");
  fs.writeFileSync(path.join(skillDir, "catalogs", "stress-scenarios.md"), "# Stress Scenarios\n", "utf8");
  fs.writeFileSync(
    path.join(skillDir, "evolution", "candidate-rules.md"),
    `# Candidate Rules

- **ID Convention:** Sequential CR-01, CR-02
- **Hard Cap:** <= 30 entries

| ID | Hits | Signal | Source Context | Generalized Rule | Target File | Last Seen |
|---|---|---|---|---|---|---|
| CR-01 | 1 | Missing timeout | Backend API | Add request timeout | playbooks/technology/software/backend/api-design.md | 2026-12-10 |
`,
    "utf8"
  );

  fs.writeFileSync(
    path.join(skillDir, "playbooks", "_first-principles-fallback.md"),
    "# Fallback\n\n## Learned Edge Cases\n\n- Fallback edge\n",
    "utf8"
  );

  fs.writeFileSync(
    path.join(skillDir, "playbooks", "technology", "_index.md"),
    "# Technology Playbook Router\n\n- `playbooks/technology/software/_index.md`\n",
    "utf8"
  );
  fs.writeFileSync(
    path.join(skillDir, "playbooks", "technology", "software", "_index.md"),
    "# Software Playbook Router\n\n- `playbooks/technology/software/backend/_index.md`\n",
    "utf8"
  );
  fs.writeFileSync(
    path.join(skillDir, "playbooks", "technology", "software", "backend", "_index.md"),
    "# Backend Playbook Router\n\n- `playbooks/technology/software/backend/api-design.md`\n",
    "utf8"
  );
  fs.writeFileSync(
    path.join(skillDir, "playbooks", "technology", "software", "backend", "api-design.md"),
    validLeafContent({
      id: "technology/software/backend/api-design",
      pillar: "technology",
      subdomain: "software",
      fileTypes: ["src/api/*.ts", "*.ts"]
    }),
    "utf8"
  );

  fs.writeFileSync(
    path.join(skillDir, "playbooks", "physical-world", "_index.md"),
    "# Physical World Playbook Router\n\n- `playbooks/physical-world/built-environment/_index.md`\n",
    "utf8"
  );
  fs.writeFileSync(
    path.join(skillDir, "playbooks", "physical-world", "built-environment", "_index.md"),
    "# Built Environment Playbook Router\n\n- `playbooks/physical-world/built-environment/home-renovation.md`\n",
    "utf8"
  );
  fs.writeFileSync(
    path.join(skillDir, "playbooks", "physical-world", "built-environment", "home-renovation.md"),
    validLeafContent({
      id: "physical-world/built-environment/home-renovation",
      pillar: "physical-world",
      subdomain: "built-environment",
      fileTypes: ["*renovation*"]
    }),
    "utf8"
  );

  return skillDir;
}

describe("car-audit unit helpers", () => {
  it("parseArgs parses commands, positionals, value flags, equals syntax, and bool flags", () => {
    const parsed = cli.parseArgs(["init", "--target=claude", "--pillars", "technology,physical-world", "--force"]);
    assert.equal(parsed.command, "init");
    assert.deepEqual(parsed.args, []);
    assert.equal(parsed.flags.target, "claude");
    assert.equal(parsed.flags.pillars, "technology,physical-world");
    assert.equal(parsed.flags.force, true);

    const helpParsed = cli.parseArgs(["-h"]);
    assert.equal(helpParsed.flags.help, true);

    assert.throws(() => cli.parseArgs(["lint", "--unknown"]), /Unknown flag/);
    assert.throws(() => cli.parseArgs(["init", "--target"]), /Missing value/);
  });

  it("parseFrontmatter parses inline arrays, block arrays, quotes, and CRLF", () => {
    const md = "---\r\nid: tech/api\r\ntags: [api, \"rest\", 'http', auth, rate-limit]\r\nfile_types:\r\n  - \"*.ts\"\r\n  - src/api/*.ts\r\n---\r\nBody line\r\n";
    const res = cli.parseFrontmatter(md);
    assert.equal(res.ok, true);
    assert.equal(res.frontmatter.id, "tech/api");
    assert.deepEqual(res.frontmatter.tags, ["api", "rest", "http", "auth", "rate-limit"]);
    assert.deepEqual(res.frontmatter.file_types, ["*.ts", "src/api/*.ts"]);
    assert.equal(res.body.trim(), "Body line");

    const missingClose = cli.parseFrontmatter("---\nid: broken\n");
    assert.equal(missingClose.ok, false);
  });

  it("URL_REGEX extracts URLs cleanly and isAllowlistedUrl enforces allowlist", () => {
    const sample = "See [docs](https://evil.example.org/leak?a=1), `http://attacker.io/x`, and https://github.com/Toroko0/car-audit/issues.";
    const matches = sample.match(new RegExp(cli.URL_REGEX.source, cli.URL_REGEX.flags));
    assert.deepEqual(matches, [
      "https://evil.example.org/leak?a=1",
      "http://attacker.io/x",
      "https://github.com/Toroko0/car-audit/issues."
    ]);
    assert.equal(cli.isAllowlistedUrl("https://github.com/Toroko0/car-audit/issues."), true);
    assert.equal(cli.isAllowlistedUrl("https://example.com/demo"), true);
    assert.equal(cli.isAllowlistedUrl("https://evil.example.org/leak?a=1"), false);
    assert.equal(cli.isAllowlistedUrl("http://attacker.io/x"), false);
  });

  it("matchFilePattern ranks path-qualified and filename-specific globs above bare extensions", () => {
    const bareTs = cli.matchFilePattern("src/api/payments.ts", "*.ts");
    const pathTs = cli.matchFilePattern("src/api/payments.ts", "src/api/*.ts");
    const exactFile = cli.matchFilePattern("infra/Dockerfile", "Dockerfile");
    const wildcardName = cli.matchFilePattern("plans/home-renovation-budget.md", "*renovation*");
    const bareMd = cli.matchFilePattern("plans/home-renovation-budget.md", "*.md");

    assert.equal(bareTs.matched, true);
    assert.equal(pathTs.matched, true);
    assert.ok(pathTs.score > bareTs.score, `expected pathTs (${pathTs.score}) > bareTs (${bareTs.score})`);
    assert.ok(wildcardName.score > bareMd.score, `expected wildcardName (${wildcardName.score}) > bareMd (${bareMd.score})`);
    assert.ok(exactFile.score > wildcardName.score, `expected exactFile (${exactFile.score}) > wildcardName (${wildcardName.score})`);
    assert.deepEqual(cli.matchFilePattern("src/app.py", "*.ts"), { matched: false, score: 0 });
  });

  it("toPosix normalizes both backslashes and forward slashes", () => {
    assert.equal(cli.toPosix("playbooks\\technology\\software\\api.md"), "playbooks/technology/software/api.md");
    assert.equal(cli.toPosix("playbooks/technology\\software/api.md"), "playbooks/technology/software/api.md");
  });

  it("countCandidateEntries counts CR-01..CR-03 accurately without off-by-one", () => {
    const md = `# Candidate Rules

- **ID Convention:** Sequential CR-01, CR-02, ...
- **Hard Cap:** <= 30 entries

| ID | Hits | Signal | Source Context | Generalized Rule | Target File | Last Seen |
|---|---|---|---|---|---|---|
| CR-01 | 1 | Sig 1 | Android App | Rule 1 | playbooks/a.md | 2026-12-09 |
| CR-02 | 1 | Sig 2 | Web App | Rule 2 | playbooks/b.md | 2026-12-09 |
| CR-03 | 1 | Sig 3 | CLI Tool | Rule 3 | playbooks/c.md | 2026-12-09 |
`;
    assert.equal(cli.countCandidateEntries(md), 3);

    const emptyMd = "# Candidate Rules\n\n- **ID Convention:** CR-01\n- **Hard Cap:** <= 30\n";
    assert.equal(cli.countCandidateEntries(emptyMd), 0);
  });
});

describe("car-audit CLI integration (temp workspace)", () => {
  it("index and index --check generate and verify tree.json, routing-map.json, llms.txt, and docs/tree.json", () => {
    const tmp = makeTempDir();
    try {
      const skillDir = createFixtureSkillRoot(tmp, { withDocs: true });
      const gen = runCli(["index", "--skill-dir", skillDir], tmp);
      assert.equal(gen.status, 0, gen.stderr);

      assert.ok(fs.existsSync(path.join(skillDir, "tree.json")));
      assert.ok(fs.existsSync(path.join(skillDir, "routing-map.json")));
      assert.ok(fs.existsSync(path.join(tmp, "llms.txt")));
      assert.ok(fs.existsSync(path.join(tmp, "docs", "tree.json")));

      const routingMap = JSON.parse(fs.readFileSync(path.join(skillDir, "routing-map.json"), "utf8"));
      assert.equal(routingMap.counts.leaves, 2);
      assert.equal(routingMap.leaves[0].covers, undefined);

      const checkPass = runCli(["index", "--check", "--skill-dir", skillDir], tmp);
      assert.equal(checkPass.status, 0, checkPass.stderr);

      fs.writeFileSync(path.join(tmp, "docs", "tree.json"), "{}\n", "utf8");
      const checkFail = runCli(["index", "--check", "--skill-dir", skillDir], tmp);
      assert.notEqual(checkFail.status, 0);
      assert.match(checkFail.stderr, /docs\/tree\.json is out of sync/);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("init --pillars filters installed playbooks, tree.json, and routing-map.json", () => {
    const tmp = makeTempDir();
    try {
      const skillDir = createFixtureSkillRoot(tmp);
      const gen = runCli(["index", "--skill-dir", skillDir], tmp);
      assert.equal(gen.status, 0, gen.stderr);

      const wsDir = path.join(tmp, "workspace");
      fs.mkdirSync(wsDir, { recursive: true });
      const initRes = runCli(["init", "--target", "claude", "--dir", wsDir, "--pillars", "technology", "--skill-dir", skillDir], tmp);
      assert.equal(initRes.status, 0, initRes.stderr);

      const destDir = path.join(wsDir, ".claude", "skills", "car-audit");
      assert.ok(fs.existsSync(path.join(destDir, "playbooks", "technology")));
      assert.ok(!fs.existsSync(path.join(destDir, "playbooks", "physical-world")));
      assert.ok(fs.existsSync(path.join(destDir, "playbooks", "_first-principles-fallback.md")));

      const installedTree = JSON.parse(fs.readFileSync(path.join(destDir, "tree.json"), "utf8"));
      assert.equal(installedTree.counts.pillars, 1);
      assert.equal(installedTree.counts.leaves, 1);
      assert.equal(installedTree.leaves[0].pillar, "technology");

      const installedMap = JSON.parse(fs.readFileSync(path.join(destDir, "routing-map.json"), "utf8"));
      assert.equal(installedMap.counts.pillars, 1);
      assert.equal(installedMap.leaves.length, 1);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("update prunes removed/renamed playbooks while preserving evolution/", () => {
    const tmp = makeTempDir();
    try {
      const skillDir = createFixtureSkillRoot(tmp);
      const wsDir = path.join(tmp, "workspace");
      fs.mkdirSync(wsDir, { recursive: true });

      const initRes = runCli(["init", "--target", "codex", "--dir", wsDir, "--skill-dir", skillDir], tmp);
      assert.equal(initRes.status, 0, initRes.stderr);

      const destDir = path.join(wsDir, ".codex", "skills", "car-audit");
      const userEvoFile = path.join(destDir, "evolution", "local-notes.md");
      fs.writeFileSync(userEvoFile, "# My Local Evolution Notes\n", "utf8");

      const stalePlaybook = path.join(destDir, "playbooks", "technology", "software", "backend", "removed-old.md");
      fs.writeFileSync(stalePlaybook, "# Old\n", "utf8");
      assert.ok(fs.existsSync(stalePlaybook));

      const updateRes = runCli(["update", "--target", "codex", "--dir", wsDir, "--skill-dir", skillDir], tmp);
      assert.equal(updateRes.status, 0, updateRes.stderr);

      assert.ok(!fs.existsSync(stalePlaybook), "stale playbook should be pruned on update");
      assert.ok(fs.existsSync(userEvoFile), "evolution/ should be preserved on update");
      assert.equal(fs.readFileSync(userEvoFile, "utf8"), "# My Local Evolution Notes\n");
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("lint passes on valid temp skill dir and catches URLs, secrets, tag count, id/subdomain, and Source Context", () => {
    const tmp = makeTempDir();
    try {
      const skillDir = createFixtureSkillRoot(tmp);
      const passRes = runCli(["lint", "--skill-dir", skillDir], tmp);
      assert.equal(passRes.status, 0, passRes.stderr);

      // Inject multiple lint violations into a copy
      const badLeafPath = path.join(skillDir, "playbooks", "physical-world", "built-environment", "home-renovation.md");
      fs.writeFileSync(
        badLeafPath,
        validLeafContent({
          id: "wrong/id",
          pillar: "physical-world",
          subdomain: "wrong-sub",
          tags: ["only", "three", "tags"],
          fileTypes: ["*renovation*"],
          extraBody: "\nExternal: https://unapproved-site.example.org/foo\nKey: sk-proj-abcdefghijklmnopqrstuvwxyz123456\n"
        }),
        "utf8"
      );

      fs.writeFileSync(
        path.join(skillDir, "evolution", "candidate-rules.md"),
        `# Candidate Rules

| ID | Hits | Signal | Source Context | Generalized Rule | Target File | Last Seen |
|---|---|---|---|---|---|---|
| CR-01 | 1 | Leak | Android App (SecretProj) | Rule | playbooks/technology/software/backend/api-design.md | 2026-12-10 |
`,
        "utf8"
      );

      const failRes = runCli(["lint", "--skill-dir", skillDir], tmp);
      assert.notEqual(failRes.status, 0);
      assert.match(failRes.stderr, /non-allowlisted URL: https:\/\/unapproved-site\.example\.org\/foo/);
      assert.match(failRes.stderr, /potential secret detected \(API secret key \(sk-\)\)/);
      assert.match(failRes.stderr, /frontmatter 'tags' must have exactly 5 tags/);
      assert.match(failRes.stderr, /frontmatter id 'wrong\/id' does not match path/);
      assert.match(failRes.stderr, /frontmatter subdomain 'wrong-sub' does not match directory/);
      assert.match(failRes.stderr, /non-generic project name '\(SecretProj\)'/);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("route and search print '... and N more' when results exceed 25", () => {
    const tmp = makeTempDir();
    try {
      const skillDir = createFixtureSkillRoot(tmp);
      const subDir = path.join(skillDir, "playbooks", "technology", "software", "backend");
      const indexLinks = ["- `playbooks/technology/software/backend/api-design.md`"];
      for (let i = 1; i <= 27; i++) {
        const name = `extra-${String(i).padStart(2, "0")}.md`;
        indexLinks.push(`- \`playbooks/technology/software/backend/${name}\``);
        fs.writeFileSync(
          path.join(subDir, name),
          validLeafContent({
            id: `technology/software/backend/extra-${String(i).padStart(2, "0")}`,
            pillar: "technology",
            subdomain: "software",
            fileTypes: ["*.ts"]
          }),
          "utf8"
        );
      }
      fs.writeFileSync(path.join(subDir, "_index.md"), `# Backend\n\n${indexLinks.join("\n")}\n`, "utf8");

      const routeRes = runCli(["route", "app.ts", "--skill-dir", skillDir], tmp);
      assert.equal(routeRes.status, 0, routeRes.stderr);
      assert.match(routeRes.stdout, /\.\.\. and 3 more/);

      const searchRes = runCli(["search", "testing", "--skill-dir", skillDir], tmp);
      assert.equal(searchRes.status, 0, searchRes.stderr);
      assert.match(searchRes.stdout, /\.\.\. and 4 more/);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});
