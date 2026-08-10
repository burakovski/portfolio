/**
 * Publication freshness — ranking boost, FAST APPLY hints (not auto-submit).
 */

export const FRESHNESS = {
  VERY_HIGH: "VERY_HIGH",
  HIGH: "HIGH",
  NORMAL: "NORMAL",
  LOWER: "LOWER",
  STALE: "STALE",
  UNKNOWN: "UNKNOWN",
};

/** Lower = fresher (for sort) */
export const FRESHNESS_RANK = {
  [FRESHNESS.VERY_HIGH]: 1,
  [FRESHNESS.HIGH]: 2,
  [FRESHNESS.NORMAL]: 3,
  [FRESHNESS.LOWER]: 4,
  [FRESHNESS.STALE]: 5,
  [FRESHNESS.UNKNOWN]: 3,
};

export function parsePublicationMs(job) {
  const raw = job.publication_date || job.published_at;
  if (!raw || raw === "unknown") return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return Date.parse(`${raw}T12:00:00Z`);
  const t = Date.parse(raw);
  return Number.isNaN(t) ? null : t;
}

export function ageHours(job, now = Date.now()) {
  const t = parsePublicationMs(job);
  if (t == null) return null;
  return (now - t) / 3600000;
}

export function freshnessTier(job, now = Date.now()) {
  const hours = ageHours(job, now);
  if (hours == null) return FRESHNESS.UNKNOWN;
  if (hours < 24) return FRESHNESS.VERY_HIGH;
  if (hours < 48) return FRESHNESS.HIGH;
  if (hours < 96) return FRESHNESS.NORMAL;
  if (hours < 168) return FRESHNESS.LOWER;
  return FRESHNESS.STALE;
}

/**
 * Raw-stage hint: published <24h and not seen before (caller sets is_new).
 * Match / Отклик applied later by agent.
 */
export function isFastApplyHint(job, { isNew = true, now = Date.now() } = {}) {
  if (!isNew) return false;
  const hours = ageHours(job, now);
  return hours != null && hours < 24;
}

export function annotateFreshness(job, extras = {}) {
  const tier = freshnessTier(job);
  return {
    ...job,
    freshness: tier,
    freshness_rank: FRESHNESS_RANK[tier],
    age_hours: ageHours(job),
    fast_apply_hint: isFastApplyHint(job, extras),
  };
}
