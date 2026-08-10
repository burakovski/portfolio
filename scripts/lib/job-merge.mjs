/**
 * Normalize, fingerprint, dedupe — shared by merge-job-raw.mjs
 */
import { annotateFreshness, FRESHNESS_RANK } from "./job-freshness.mjs";

const COMPANY_SUFFIX =
  /\b(ооо|zao|zaо|jsc|llc|ltd|inc|corp|group|lab|labs|software|technologies)\b/gi;

const TITLE_NORMALIZE = [
  [/\bsr\.?\b/gi, "senior"],
  [/\bjr\.?\b/gi, "junior"],
  [/\bprod\.?\s*designer\b/gi, "product designer"],
  [/\bux\/ui\b/gi, "ux ui"],
  [/\s+/g, " "],
];

/** Lower = preferred apply URL */
export const URL_SOURCE_RANK = {
  greenhouse: 10,
  ashby: 11,
  lever: 12,
  workable: 20,
  smartrecruiters: 21,
  teamtailor: 22,
  workday: 23,
  bamboohr: 24,
  careers: 30,
  linkedin: 40,
  hh: 50,
  rabota: 51,
  habr: 52,
  getmatch: 60,
  geekjob: 61,
  designer: 62,
  hirehi: 90,
  hirify: 91,
  unknown: 99,
};

export function minskDate(d = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Minsk",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
}

export function normalizeCompany(name = "") {
  return name
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(COMPANY_SUFFIX, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeTitle(title = "") {
  let t = title.toLowerCase().trim();
  for (const [re, rep] of TITLE_NORMALIZE) t = t.replace(re, rep);
  return t.trim();
}

export function normalizeLocation(location = "") {
  if (!location) return "";
  return location
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/\bremote\b/g, "remote")
    .trim();
}

export function detectUrlSourceType(url = "") {
  const u = (url || "").toLowerCase();
  if (/greenhouse\.io/.test(u)) return "greenhouse";
  if (/ashbyhq\.com/.test(u)) return "ashby";
  if (/lever\.co/.test(u)) return "lever";
  if (/workable\.com/.test(u)) return "workable";
  if (/smartrecruiters\.com/.test(u)) return "smartrecruiters";
  if (/teamtailor\.com/.test(u)) return "teamtailor";
  if (/myworkdayjobs\.com/.test(u)) return "workday";
  if (/bamboohr\.com/.test(u)) return "bamboohr";
  if (/linkedin\.com/.test(u)) return "linkedin";
  if (/hh\.(ru|kz|by)/.test(u) || /\/vacancy\//.test(u)) return "hh";
  if (/rabota\.by/.test(u)) return "rabota";
  if (/career\.habr\.com/.test(u)) return "habr";
  if (/getmatch\.ru/.test(u)) return "getmatch";
  if (/geekjob\.ru/.test(u)) return "geekjob";
  if (/designer\.ru/.test(u)) return "designer";
  if (/hirehi\.ru/.test(u)) return "hirehi";
  if (/hirify\.me/.test(u)) return "hirify";
  if (/\/careers|\/jobs|\/vacancies/.test(u)) return "careers";
  return "unknown";
}

export function urlRank(url = "", sourceType = null) {
  const type = sourceType || detectUrlSourceType(url);
  return URL_SOURCE_RANK[type] ?? URL_SOURCE_RANK.unknown;
}

export function normalizeUrl(url = "") {
  try {
    const u = new URL(url);
    u.hash = "";
    u.search = "";
    let path = u.pathname.replace(/\/+$/, "");
    return `${u.protocol}//${u.host}${path}`.toLowerCase();
  } catch {
    return (url || "").trim().toLowerCase();
  }
}

export function externalJobId(url = "") {
  const patterns = [
    /greenhouse\.io\/[^/]+\/jobs\/(\d+)/i,
    /ashbyhq\.com\/[^/]+\/([a-f0-9-]{36})/i,
    /lever\.co\/[^/]+\/([a-f0-9-]{36})/i,
    /\/vacancy\/(\d+)/i,
    /jobs\.workable\.com\/[^/]+\/j\/([A-Z0-9]+)/i,
  ];
  for (const re of patterns) {
    const m = re.exec(url);
    if (m) return `${re.source}:${m[1]}`;
  }
  return null;
}

export function vacancyFingerprint(job) {
  const company = normalizeCompany(job.company || "");
  const title = normalizeTitle(job.title || "");
  const loc = normalizeLocation(job.location || "");
  return [company, title, loc].filter(Boolean).join("|");
}

export function withinDays(isoOrDate, days) {
  if (!isoOrDate || isoOrDate === "unknown") return true;
  const t = Date.parse(isoOrDate.length === 10 ? `${isoOrDate}T12:00:00` : isoOrDate);
  if (Number.isNaN(t)) return true;
  return Date.now() - t <= days * 86400000;
}

/**
 * Map artifact job → canonical merged shape
 */
export function canonicalizeJob(raw, meta = {}) {
  const url = raw.original_url || raw.url || raw.source_url || "";
  const sourceType = raw.source_type || detectUrlSourceType(url);
  const mechanic = meta.mechanic ?? raw.mechanic ?? null;
  const channel = meta.channel ?? raw.channel ?? null;
  const search_window = meta.search_window || raw.search_window || "primary";

  return {
    company: (raw.company || "—").trim(),
    title: (raw.title || "").trim(),
    source: meta.source_label || raw.source || meta.input_file || "unknown",
    source_url: raw.source_url || raw.source || url,
    original_url: url,
    publication_date: raw.publication_date || "unknown",
    published_at: raw.published_at || null,
    location: raw.location || null,
    remote: raw.remote ?? null,
    description: raw.description || null,
    mechanic,
    channel,
    search_window,
    source_type: sourceType,
    kz_eligibility: raw.kz_eligibility || null,
    by_eligibility: raw.by_eligibility || null,
    kz_applyable_from_by: raw.kz_applyable_from_by ?? null,
    by_applyable_from_by: raw.by_applyable_from_by ?? null,
    priority: raw.priority || null,
    fingerprint: null,
    sources_seen: [meta.input_file || meta.source_label || "unknown"].filter(Boolean),
    merged_from: 1,
  };
}

/**
 * Extract job rows from Mechanic 1/2 artifact JSON
 */
export function jobsFromArtifact(artifact, inputFile = "", meta = {}) {
  if (!artifact || typeof artifact !== "object") return [];

  const mechanic = artifact.mechanic ?? null;
  const channel = artifact.channel ?? null;
  const label = inputFile || artifact.mechanic || "artifact";
  const search_window = meta.search_window || (inputFile.includes("backfill") ? "backfill" : "primary");

  if (Array.isArray(artifact.jobs) && artifact.jobs.length > 0) {
    return artifact.jobs.map((j) =>
      canonicalizeJob(j, { mechanic, channel, input_file: label, search_window }),
    );
  }

  if (Array.isArray(artifact.items)) {
    return artifact.items.map((j) =>
      canonicalizeJob(j, { mechanic: mechanic || "agent", input_file: label, search_window }),
    );
  }

  return [];
}

function pickWinner(existing, candidate) {
  const existingRank = urlRank(existing.original_url, existing.source_type);
  const candidateRank = urlRank(candidate.original_url, candidate.source_type);

  if (candidateRank < existingRank) return { winner: candidate, loser: existing };
  if (candidateRank > existingRank) return { winner: existing, loser: candidate };

  const existingDate = existing.publication_date || "";
  const candidateDate = candidate.publication_date || "";
  if (candidateDate > existingDate) return { winner: candidate, loser: existing };
  return { winner: existing, loser: candidate };
}

function mergeJobRecords(winner, loser) {
  winner.sources_seen = [...new Set([...(winner.sources_seen || []), ...(loser.sources_seen || [])])];
  winner.merged_from = (winner.merged_from || 1) + (loser.merged_from || 1);

  if (!winner.description && loser.description) winner.description = loser.description;
  if (!winner.location && loser.location) winner.location = loser.location;
  if (winner.remote == null && loser.remote != null) winner.remote = loser.remote;
  if (!winner.kz_eligibility && loser.kz_eligibility) winner.kz_eligibility = loser.kz_eligibility;
  if (!winner.by_eligibility && loser.by_eligibility) winner.by_eligibility = loser.by_eligibility;
  if (winner.kz_applyable_from_by == null && loser.kz_applyable_from_by != null) {
    winner.kz_applyable_from_by = loser.kz_applyable_from_by;
  }
  if (winner.by_applyable_from_by == null && loser.by_applyable_from_by != null) {
    winner.by_applyable_from_by = loser.by_applyable_from_by;
  }

  return winner;
}

/**
 * Dedupe by URL, external job id, fingerprint
 */
export function dedupeJobs(jobs) {
  const byKey = new Map();
  const duplicateLog = [];

  for (const job of jobs) {
    job.fingerprint = vacancyFingerprint(job);
    const keys = [
      normalizeUrl(job.original_url),
      externalJobId(job.original_url),
      job.fingerprint,
    ].filter(Boolean);

    let matchedKey = null;
    for (const k of keys) {
      if (byKey.has(k)) {
        matchedKey = k;
        break;
      }
    }

    if (!matchedKey) {
      for (const k of keys) byKey.set(k, job);
      continue;
    }

    const existing = byKey.get(matchedKey);
    const { winner, loser } = pickWinner(existing, job);
    mergeJobRecords(winner, loser);

    duplicateLog.push({
      fingerprint: job.fingerprint,
      kept: winner.original_url,
      dropped: loser.original_url,
      sources: winner.sources_seen,
    });

    for (const k of keys) byKey.set(k, winner);
  }

  const unique = new Map();
  for (const job of byKey.values()) {
    unique.set(normalizeUrl(job.original_url) || job.fingerprint, job);
  }

  return {
    jobs: [...unique.values()],
    duplicates_removed: duplicateLog.length,
    duplicate_log: duplicateLog,
  };
}

export function sortMergedJobs(jobs) {
  return [...jobs].sort((a, b) => {
    const fa = a.freshness_rank ?? FRESHNESS_RANK.UNKNOWN ?? 3;
    const fb = b.freshness_rank ?? FRESHNESS_RANK.UNKNOWN ?? 3;
    if (fa !== fb) return fa - fb;
    const dateDiff = (b.publication_date || "").localeCompare(a.publication_date || "");
    if (dateDiff !== 0) return dateDiff;
    return (a.company || "").localeCompare(b.company || "");
  });
}

export function annotateJobsFreshness(jobs, history) {
  return jobs.map((j) => {
    const fp = j.fingerprint || vacancyFingerprint(j);
    const isNew = history ? !history.urls.has(normalizeUrl(j.original_url)) && !history.fingerprints.has(fp) : true;
    return annotateFreshness({ ...j, fingerprint: fp }, { isNew });
  });
}

export function buildMergeMarkdown(artifact) {
  const lines = [
    `# Merged raw · ${artifact.date}`,
    "",
    `- generated_at: ${artifact.generated_at}`,
    `- days_window: ${artifact.days_window?.primary ?? artifact.days_window} (+ backfill ${artifact.days_window?.backfill ?? "—"}d)`,
    `- primary_in_window: ${artifact.stats.primary_in_window ?? artifact.stats.in_window}`,
    `- backfill_new: ${artifact.stats.backfill_new ?? 0}`,
    `- raw_total: ${artifact.stats.raw_total}`,
    `- after_dedupe: ${artifact.stats.after_dedupe}`,
    `- in_window: ${artifact.stats.in_window}`,
    `- duplicates_removed: ${artifact.stats.duplicates_removed}`,
    `- inputs: ${artifact.inputs.length}`,
    "",
    "## Rolling KPI (7d)",
    "",
    artifact.rolling_kpi
      ? `- runs: ${artifact.rolling_kpi.runs} · raw: ${artifact.rolling_kpi.raw_total} · in_window: ${artifact.rolling_kpi.in_window}`
      : "_See merge JSON._",
    "",
    "## Inputs",
    "",
  ];

  for (const inp of artifact.inputs) {
    lines.push(`- **${inp.file}** · mechanic ${inp.mechanic || "—"} · jobs ${inp.job_count}`);
  }

  if (artifact.inputs_missing?.length) {
    lines.push("", "## Inputs missing (optional)", "");
    for (const m of artifact.inputs_missing) lines.push(`- ${m}`);
  }

  lines.push("", "## Jobs (deduped)", "");
  if (artifact.jobs.length === 0) {
    lines.push("_No jobs in merge._");
  } else {
    lines.push("| # | Company | Title | Window | Fresh | FAST | Published | URL |");
    lines.push("|---|---------|-------|--------|-------|------|-----------|-----|");
    artifact.jobs.slice(0, 200).forEach((j, i) => {
      const fast = j.fast_apply_hint ? "⚡" : "·";
      lines.push(
        `| ${i + 1} | ${j.company.replace(/\|/g, "/")} | ${j.title.replace(/\|/g, "/")} | ${j.search_window || "—"} | ${j.freshness || "—"} | ${fast} | ${j.publication_date} | ${j.original_url} |`,
      );
    });
    if (artifact.jobs.length > 200) {
      lines.push("", `_… and ${artifact.jobs.length - 200} more in JSON._`);
    }
  }

  if (artifact.duplicate_log?.length) {
    lines.push("", "## Dedup merged (sample)", "");
    for (const d of artifact.duplicate_log.slice(0, 30)) {
      lines.push(`- **${d.fingerprint}** · kept ${d.kept} · dropped ${d.dropped}`);
    }
  }

  lines.push(
    "",
    "## Next (agent)",
    "",
    "Mechanic 1 aggregators (rabota, hh.ru, …) → add `YYYY-MM-DD-agent-raw.json` → re-run merge.",
    "Then: blacklist → history → full JD → Match → `YYYY-MM-DD.md` → Telegram (no cover letters in cron).",
  );

  return lines.join("\n");
}
