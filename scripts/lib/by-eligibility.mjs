/**
 * Belarus hiring eligibility — per vacancy, not per company origin.
 * «Белорусское происхождение» ≠ «нанимает из Беларуси сейчас».
 */

export const BY_STATUS = {
  BY_CONFIRMED: "BY_CONFIRMED",
  BY_REMOTE_OK: "BY_REMOTE_OK",
  BY_CHECK: "BY_CHECK",
  BY_GEO_MISMATCH: "BY_GEO_MISMATCH",
  BY_OFFICE_OTHER: "BY_OFFICE_OTHER",
  UNKNOWN: "UNKNOWN",
};

export const BY_STATUS_RANK = {
  [BY_STATUS.BY_CONFIRMED]: 1,
  [BY_STATUS.BY_REMOTE_OK]: 2,
  [BY_STATUS.UNKNOWN]: 3,
  [BY_STATUS.BY_CHECK]: 4,
  [BY_STATUS.BY_GEO_MISMATCH]: 5,
  [BY_STATUS.BY_OFFICE_OTHER]: 6,
};

export function isByChannelApplyable(status) {
  return (
    status === BY_STATUS.BY_CONFIRMED ||
    status === BY_STATUS.BY_REMOTE_OK ||
    status === BY_STATUS.UNKNOWN ||
    status === BY_STATUS.BY_CHECK
  );
}

const BY_MARKERS =
  /\b(belarus|беларус|беларусь|minsk|минск|republic of belarus|г\.?\s*минск)\b/i;
const BY_EXCLUDED =
  /\b(no\s+belarus|except\s+belarus|excluding\s+belarus|не\s+рассматриваем\s+беларус|без\s+беларус)/i;
const REMOTE_MARKERS =
  /\b(remote|удалён|удален|distributed|work from anywhere|worldwide|anywhere|wfh)\b/i;
const HYBRID_MARKERS = /\b(hybrid|гибрид|partially remote|иногда в офис)/i;
const OFFICE_MARKERS = /\b(on[- ]?site|in[- ]?office|office[- ]?based|офис|на месте|в офисе)\b/i;
const GEO_MISMATCH =
  /\b(poland|poland only|germany|lithuania|georgia|uk only|us only|eu only|только\s+польша|только\s+германия|только\s+литва|только\s+россия|remote\s+russia|удалённо\s+по\s+рф)\b/i;
const CIS_OK = /\b(cis|снг|eastern europe|cee|belarus|беларус|minsk|минск)\b/i;

function haystack(job) {
  return [job.title, job.location, job.description, job.remote === true ? "remote" : ""]
    .filter(Boolean)
    .join("\n");
}

/**
 * @param {object} job
 * @param {object} [company]
 */
export function classifyByEligibility(job, company = {}) {
  const text = haystack(job);
  const isByCompany =
    company.region === "BY" ||
    company.priority === "BY" ||
    (company.channels || []).includes("BY");

  if (BY_EXCLUDED.test(text)) {
    return {
      status: BY_STATUS.BY_GEO_MISMATCH,
      rank: BY_STATUS_RANK[BY_STATUS.BY_GEO_MISMATCH],
      applyable_from_by: false,
      reason: "belarus_excluded",
    };
  }

  if (BY_MARKERS.test(text)) {
    if (REMOTE_MARKERS.test(text) || job.remote === true) {
      return {
        status: BY_STATUS.BY_REMOTE_OK,
        rank: BY_STATUS_RANK[BY_STATUS.BY_REMOTE_OK],
        applyable_from_by: true,
        reason: "belarus_and_remote",
      };
    }
    return {
      status: BY_STATUS.BY_CONFIRMED,
      rank: BY_STATUS_RANK[BY_STATUS.BY_CONFIRMED],
      applyable_from_by: true,
      reason: "belarus_location",
    };
  }

  if (GEO_MISMATCH.test(text) && !CIS_OK.test(text)) {
    return {
      status: BY_STATUS.BY_GEO_MISMATCH,
      rank: BY_STATUS_RANK[BY_STATUS.BY_GEO_MISMATCH],
      applyable_from_by: false,
      reason: "geo_mismatch",
    };
  }

  if (REMOTE_MARKERS.test(text) || job.remote === true) {
    if (CIS_OK.test(text)) {
      return {
        status: BY_STATUS.BY_REMOTE_OK,
        rank: BY_STATUS_RANK[BY_STATUS.BY_REMOTE_OK],
        applyable_from_by: true,
        reason: "remote_cis",
      };
    }
    if (isByCompany && company.byHiring === "check_vacancy") {
      return {
        status: BY_STATUS.BY_CHECK,
        rank: BY_STATUS_RANK[BY_STATUS.BY_CHECK],
        applyable_from_by: false,
        reason: "by_company_remote_geo_unclear",
      };
    }
  }

  if (OFFICE_MARKERS.test(text) && !REMOTE_MARKERS.test(text) && !HYBRID_MARKERS.test(text)) {
    return {
      status: BY_STATUS.BY_OFFICE_OTHER,
      rank: BY_STATUS_RANK[BY_STATUS.BY_OFFICE_OTHER],
      applyable_from_by: false,
      reason: "office_without_by",
    };
  }

  if (isByCompany) {
    const hiring = company.byHiring || "check_vacancy";
    if (hiring === "confirmed" || hiring === "active") {
      return {
        status: BY_STATUS.BY_CHECK,
        rank: BY_STATUS_RANK[BY_STATUS.BY_CHECK],
        applyable_from_by: false,
        reason: "by_company_check_vacancy",
      };
    }
  }

  return {
    status: BY_STATUS.UNKNOWN,
    rank: BY_STATUS_RANK[BY_STATUS.UNKNOWN],
    applyable_from_by: false,
    reason: "needs_recruiter_check",
  };
}

export function byJobSortKey(job, company = {}) {
  const dailyBoost = company.byDailyTierA ? -0.3 : 0;
  const ruBoost = company.ruCore && job.by_eligibility === BY_STATUS.BY_CHECK ? -0.2 : 0;
  const pdBoost = company.pdStars ? (6 - Math.min(company.pdStars, 5)) * 0.05 : 0;
  return (job.by_eligibility_rank ?? 99) + dailyBoost + ruBoost + pdBoost;
}

export function annotateByJob(job, company) {
  const el = classifyByEligibility(job, company);
  return {
    ...job,
    by_eligibility: el.status,
    by_eligibility_rank: el.rank,
    by_applyable_from_by: el.applyable_from_by,
    by_eligibility_reason: el.reason,
    by_tier: company.byTier || null,
    by_daily_tier_a: company.byDailyTierA ?? false,
  };
}
