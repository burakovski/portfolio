#!/usr/bin/env node
/**
 * Daily vacancy search — scripted Mechanic 1 (KZ) + Mechanic 2 (BY/KZ/A), then merge.
 *
 * Mechanic 1 full (rabota, hh.ru, …) + Match + cover letters = agent after merge.
 * Internet discovery (site:greenhouse) = weekly or Pass 2, not daily.
 *
 * Usage:
 *   node scripts/daily-vacancy-pipeline.mjs
 *   node scripts/daily-vacancy-pipeline.mjs --skip-fetch --date 2026-08-10
 *   node scripts/daily-vacancy-pipeline.mjs --fetch-only
 *   node scripts/daily-vacancy-pipeline.mjs --dry-run
 */
import { spawnSync } from "node:child_process";
import { existsSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { minskDate } from "./lib/job-merge.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

function usage() {
  console.error(`Usage:
  node scripts/daily-vacancy-pipeline.mjs [--date YYYY-MM-DD] [--days N]
    [--skip-fetch] [--fetch-only] [--dry-run]

Steps:
  1. aggregator-hh-kz (--days N)
  2. company-careers BY, KZ, A (--days N)
  3. merge-job-raw.mjs
  4. write pipeline stub MD for agent (Match, Telegram, cover letters)`);
  process.exit(1);
}

function parseArgs(argv) {
  const opts = {
    date: minskDate(),
    days: 2,
    skipFetch: false,
    fetchOnly: false,
    dryRun: false,
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--date") opts.date = argv[++i];
    else if (a === "--days") opts.days = Number(argv[++i]);
    else if (a === "--skip-fetch") opts.skipFetch = true;
    else if (a === "--fetch-only") opts.fetchOnly = true;
    else if (a === "--dry-run") opts.dryRun = true;
    else usage();
  }
  return opts;
}

function runNode(script, args, label) {
  const cmd = `node scripts/${script} ${args.join(" ")}`.trim();
  console.error(`\n▶ ${label}\n   ${cmd}`);
  if (process.env.DRY_RUN === "1") return { ok: true, status: 0 };

  const r = spawnSync("node", [`scripts/${script}`, ...args], {
    cwd: ROOT,
    stdio: "inherit",
    env: process.env,
  });
  return { ok: r.status === 0, status: r.status ?? 1 };
}

function buildPipelineStub(date, days) {
  return `# New Job · ${date}

- timezone: Europe/Minsk
- generated_at: ${new Date().toISOString()}
- pipeline: daily-vacancy-pipeline.mjs
- pass: 1
- days_window: ${days}

## Coverage Report

_Scripted sources — fill after agent pass._

| Source | Status |
|--------|--------|
| hh.kz / almaty.hh.kz | see \`${date}-hh-kz-raw.md\` |
| Mechanic 2 BY | see \`${date}-company-by-raw.md\` |
| Mechanic 2 KZ | see \`${date}-company-kz-raw.md\` |
| Mechanic 2 Tier A | see \`${date}-company-a-raw.md\` |
| Merge | see \`${date}-merged-raw.md\` |
| rabota.by | agent · Mechanic 1 |
| hh.ru | agent · Mechanic 1 |
| designer.ru | agent · Mechanic 1 |
| Habr Career | agent · Mechanic 1 |
| getmatch / geekjob | agent · Mechanic 1 |
| HireHi / Hirify | agent · originals required |

**Agent next:** add \`${date}-agent-raw.json\` if needed → \`npm run jobs:merge\` → blacklist → history → full JD → Match → fill sections below.

## List (Telegram)

\`\`\`text
🔎 Vacancy Search — ${date.split("-").reverse().join(".")}
Найдено: — · dedupe: — · Match≥75%: — · NEW: — · Reposted: —
\`\`\`

_Pending Match pass._

## Items (all scored)

| # | role | company | url | location | published | match | apply | status |

## Reserve (65–74%)

## Raw skipped (date)

## Dedup merged

See \`${date}-merged-raw.md\`.

---

**No cover letters in this file.** Letters only when user asks «покажи найденные».
`;
}

function main() {
  const opts = parseArgs(process.argv);
  const dailyDir = resolve(ROOT, "job-search-daily");
  const outA = `job-search-daily/${opts.date}-company-a-raw.json`;
  const mergedJson = `job-search-daily/${opts.date}-merged-raw.json`;
  const stubMd = resolve(dailyDir, `${opts.date}.md`);

  const fetchSteps = [
    {
      label: "Mechanic 1 — hh.kz",
      script: "aggregator-hh-kz.mjs",
      args: ["--days", String(opts.days), "--out", `job-search-daily/${opts.date}-hh-kz-raw.json`],
    },
    {
      label: "Mechanic 2 — BY",
      script: "company-careers-search.mjs",
      args: [
        "--priority",
        "BY",
        "--days",
        String(opts.days),
        "--out",
        `job-search-daily/${opts.date}-company-by-raw.json`,
      ],
    },
    {
      label: "Mechanic 2 — KZ",
      script: "company-careers-search.mjs",
      args: [
        "--priority",
        "KZ",
        "--days",
        String(opts.days),
        "--out",
        `job-search-daily/${opts.date}-company-kz-raw.json`,
      ],
    },
    {
      label: "Mechanic 2 — Tier A",
      script: "company-careers-search.mjs",
      args: ["--priority", "A", "--days", String(opts.days), "--out", outA],
    },
  ];

  if (opts.dryRun) {
    console.log(
      JSON.stringify(
        {
          date: opts.date,
          days: opts.days,
          skipFetch: opts.skipFetch,
          fetchOnly: opts.fetchOnly,
          steps: fetchSteps,
          merge: `merge-job-raw.mjs --date ${opts.date} --days ${opts.days}`,
          stub: stubMd,
        },
        null,
        2,
      ),
    );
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

  const mergeArgs = ["--date", opts.date, "--days", String(opts.days)];
  const merge = runNode("merge-job-raw.mjs", mergeArgs, "Merge raw");
  if (!merge.ok) failures.push("merge");

  mkdirSync(dailyDir, { recursive: true });
  if (!existsSync(stubMd)) {
    writeFileSync(stubMd, buildPipelineStub(opts.date, opts.days));
    console.log(`\nWrote stub ${stubMd}`);
  } else {
    console.log(`\nStub exists, not overwriting: ${stubMd}`);
  }

  console.log("\n--- Daily pipeline (scripted) complete ---");
  console.log(`Merged: ${mergedJson}`);
  console.log("Agent: Mechanic 1 aggregators → agent-raw.json → jobs:merge → Match → update .md → Telegram");
  if (failures.length) {
    console.error(`Failures: ${failures.join(", ")}`);
    process.exit(1);
  }
}

main();
