#!/usr/bin/env node
/**
 * Daily vacancy search — scripted Mechanic 1 (KZ) + Mechanic 2 (BY/KZ/A), then merge.
 *
 * Dual window: primary 2d (Telegram focus) + backfill 7d (NEW only, not in history).
 * Mechanic 1 full + Match + cover letters = agent after merge.
 * Internet discovery = weekly or Pass 2 (`scripts/data/discovery-sources.json`).
 */
import { spawnSync } from "node:child_process";
import { existsSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { minskDate } from "./lib/job-merge.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const PRIMARY_DAYS = 2;
const BACKFILL_DAYS = 7;

function usage() {
  console.error(`Usage:
  node scripts/daily-vacancy-pipeline.mjs [--date YYYY-MM-DD]
    [--skip-fetch] [--fetch-only] [--no-backfill] [--dry-run]

Steps:
  1. Primary fetch (--days ${PRIMARY_DAYS}) — hh.kz, BY, KZ, Tier A
  2. Backfill fetch (--days ${BACKFILL_DAYS}) — same pools, -backfill- outputs
  3. merge-job-raw.mjs (primary + backfill, history filter)
  4. stub MD for agent Match / Telegram`);
  process.exit(1);
}

function parseArgs(argv) {
  const opts = {
    date: minskDate(),
    skipFetch: false,
    fetchOnly: false,
    noBackfill: false,
    dryRun: false,
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--date") opts.date = argv[++i];
    else if (a === "--skip-fetch") opts.skipFetch = true;
    else if (a === "--fetch-only") opts.fetchOnly = true;
    else if (a === "--no-backfill") opts.noBackfill = true;
    else if (a === "--dry-run") opts.dryRun = true;
    else usage();
  }
  return opts;
}

function runNode(script, args, label) {
  console.error(`\n▶ ${label}\n   node scripts/${script} ${args.join(" ")}`);
  const r = spawnSync("node", [`scripts/${script}`, ...args], {
    cwd: ROOT,
    stdio: "inherit",
    env: process.env,
  });
  return { ok: r.status === 0, status: r.status ?? 1 };
}

function fetchStep(label, script, args) {
  return { label, script, args };
}

function buildFetchSteps(date, { backfill = false } = {}) {
  const suffix = backfill ? "-backfill" : "";
  const days = backfill ? BACKFILL_DAYS : PRIMARY_DAYS;
  const tag = backfill ? "backfill 7d" : "primary 2d";

  return [
    fetchStep(
      `Mechanic 1 — hh.kz (${tag})`,
      "aggregator-hh-kz.mjs",
      ["--days", String(days), "--out", `job-search-daily/${date}-hh-kz${suffix}-raw.json`],
    ),
    fetchStep(
      `Mechanic 2 — BY (${tag})`,
      "company-careers-search.mjs",
      [
        "--priority",
        "BY",
        "--days",
        String(days),
        "--out",
        `job-search-daily/${date}-company-by${suffix}-raw.json`,
      ],
    ),
    fetchStep(
      `Mechanic 2 — KZ (${tag})`,
      "company-careers-search.mjs",
      [
        "--priority",
        "KZ",
        "--days",
        String(days),
        "--out",
        `job-search-daily/${date}-company-kz${suffix}-raw.json`,
      ],
    ),
    fetchStep(
      `Mechanic 2 — Tier A (${tag})`,
      "company-careers-search.mjs",
      [
        "--priority",
        "A",
        "--days",
        String(days),
        "--out",
        `job-search-daily/${date}-company-a${suffix}-raw.json`,
      ],
    ),
  ];
}

function buildPipelineStub(date) {
  const dDisplay = date.split("-").reverse().join(".");
  return `# New Job · ${date}

- timezone: Europe/Minsk
- generated_at: ${new Date().toISOString()}
- pipeline: daily-vacancy-pipeline.mjs
- pass: 1
- days_window: primary ${PRIMARY_DAYS}d · backfill ${BACKFILL_DAYS}d (NEW only)

## KPI (fill after Match)

| Metric | Today |
|--------|-------|
| Sources checked | — |
| Companies checked | — |
| Raw found | — |
| Unique (dedupe) | — |
| Primary (2d) | — |
| Backfill new (3–7d) | — |
| Relevant ≥85% | — |
| Relevant ≥75% | — |
| Relevant ≥65% | — |
| NEW | — |
| Reposted | — |
| FAST APPLY (<24h) | — |

### Rolling 7d

_See \`${date}-merged-raw.md\` § Rolling KPI._

## Coverage Report

| Source | Status |
|--------|--------|
| hh.kz / almaty.hh.kz | \`${date}-hh-kz-raw.md\` + backfill |
| Mechanic 2 BY/KZ/A | \`*-company-*-raw.md\` |
| Merge | \`${date}-merged-raw.md\` |
| rabota.by · hh.ru · designer · Habr | agent · Mechanic 1 |
| getmatch · geekjob · HireHi · Hirify | agent · originals |

**Agent:** \`${date}-agent-raw.json\` → \`npm run jobs:merge\` → Match → sections below.

## List (Telegram)

Sort: **FAST APPLY** → freshness → Match (within да/да*). ≤10, original URL only.

\`\`\`text
🔎 Vacancy Search — ${dDisplay}
Найдено: — · dedupe: — · ≥75%: — · NEW: — · Backfill: — · FAST: —
\`\`\`

## Items (all scored)

| # | role | company | url | fresh | match | apply | status |

status: NEW · BACKFILL · REPOSTED · FAST APPLY · Повтор

## Reserve (65–74%)

## Opportunistic (60–64%)

Только артефакт — не Telegram. Отклик чаще **да*** или «если интересно».

## Raw skipped (date)

## Dedup merged

See \`${date}-merged-raw.md\`.

---

**No cover letters here.** «покажи найденные» → письма для да/да*/да, повтор.
`;
}

function main() {
  const opts = parseArgs(process.argv);
  const dailyDir = resolve(ROOT, "job-search-daily");
  const mergedJson = `job-search-daily/${opts.date}-merged-raw.json`;
  const stubMd = resolve(dailyDir, `${opts.date}.md`);

  const fetchSteps = [
    ...buildFetchSteps(opts.date, { backfill: false }),
    ...(opts.noBackfill ? [] : buildFetchSteps(opts.date, { backfill: true })),
  ];

  if (opts.dryRun) {
    console.log(JSON.stringify({ date: opts.date, fetchSteps, merge: "merge-job-raw.mjs", stubMd }, null, 2));
    return;
  }

  const failures = [];

  if (!opts.skipFetch) {
    for (const step of fetchSteps) {
      const r = runNode(step.script, step.args, step.label);
      if (!r.ok) failures.push(step.label);
    }
  }

  if (opts.fetchOnly) {
    console.log(`\nFetch-only done.${failures.length ? ` Failed: ${failures.join(", ")}` : ""}`);
    process.exit(failures.length ? 1 : 0);
  }

  const merge = runNode(
    "merge-job-raw.mjs",
    [
      "--date",
      opts.date,
      "--days-primary",
      String(PRIMARY_DAYS),
      "--days-backfill",
      String(BACKFILL_DAYS),
    ],
    "Merge raw (primary + backfill)",
  );
  if (!merge.ok) failures.push("merge");

  mkdirSync(dailyDir, { recursive: true });
  if (!existsSync(stubMd)) {
    writeFileSync(stubMd, buildPipelineStub(opts.date));
    console.log(`\nWrote stub ${stubMd}`);
  } else {
    console.log(`\nStub exists, not overwriting: ${stubMd}`);
  }

  console.log("\n--- Daily pipeline complete ---");
  console.log(`Merged: ${mergedJson}`);
  console.log("Agent: Mechanic 1 → agent-raw → merge → Match → .md → Telegram");
  if (failures.length) {
    console.error(`Failures: ${failures.join(", ")}`);
    process.exit(1);
  }
}

main();
