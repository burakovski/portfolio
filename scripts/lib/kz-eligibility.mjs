/**
 * Kazakhstan Remote-from-Belarus eligibility
 *
 * Do NOT treat ATS "remote: true" as international remote for KZ companies.
 * Classify each vacancy into one of six statuses and rank for BY candidate.
 */

export const KZ_STATUS = {
  REMOTE_BY: "REMOTE_BY",
  REMOTE_CIS: "REMOTE_CIS",
  REMOTE_KZ_ONLY: "REMOTE_KZ_ONLY",
  HYBRID_KZ: "HYBRID_KZ",
  OFFICE_KZ: "OFFICE_KZ",
  UNKNOWN: "UNKNOWN",
};

/** Lower rank = higher priority for candidate from Belarus */
export const KZ_STATUS_RANK = {
  [KZ_STATUS.REMOTE_BY]: 1,
  [KZ_STATUS.REMOTE_CIS]: 2,
  [KZ_STATUS.UNKNOWN]: 3,
  [KZ_STATUS.HYBRID_KZ]: 4,
  [KZ_STATUS.REMOTE_KZ_ONLY]: 5,
  [KZ_STATUS.OFFICE_KZ]: 6,
};

/** Include in main KZ-channel applyable list (excludes office / KZ-only remote) */
export function isKzChannelApplyable(status) {
  return (
    status === KZ_STATUS.REMOTE_BY ||
    status === KZ_STATUS.REMOTE_CIS ||
    status === KZ_STATUS.UNKNOWN
  );
}

const BY_MARKERS =
  /\b(belarus|беларус|беларусь|republic of belarus)\b/i;
const BY_EXCLUDED =
  /\b(no\s+belarus|except\s+belarus|excluding\s+belarus|without\s+belarus|не\s+рассматриваем\s+беларус|без\s+беларус)/i;
const KZ_MARKERS =
  /\b(kazakhstan|казахстан|almaty|алматы|astana|астана|nur[- ]?sultan|атырау|shymkent|караганд)/i;
const CIS_MARKERS =
  /\b(cis|снг|commonwealth of independent|eastern europe(?:\s+and\s+cis)?|post[- ]?soviet|countries:\s*.*belarus)/i;
const REMOTE_MARKERS =
  /\b(remote|удалён|удален|distributed|work from home|wfh|anywhere)\b/i;
const HYBRID_MARKERS =
  /\b(hybrid|гибрид|partially remote|part[- ]?remote|flexible office|sometimes in office|иногда в офис)/i;
const OFFICE_MARKERS =
  /\b(on[- ]?site|in[- ]?office|office[- ]?based|офис|на месте|присутствие в офисе|в офисе)\b/i;
const KZ_ONLY_MARKERS =
  /\b(only\s+kazakhstan|kazakhstan\s+only|within\s+kazakhstan|inside\s+kazakhstan|удалённо\s+по\s+казахстан|удаленно\s+по\s+казахстан|только\s+казахстан|remote\s+within\s+kazakhstan|based in kazakhstan only|must be located in kazakhstan|residents? of kazakhstan only)/i;
const MULTI_COUNTRY_LIST = /[/|,|·]/;

function haystack({ title = "", location = "", description = "", remote = null } = {}) {
  return [title, location, description, remote === true ? "remote" : ""]
    .filter(Boolean)
    .join("\n")
    .toLowerCase();
}

function listsBelarus(text) {
  if (BY_EXCLUDED.test(text)) return false;
  return BY_MARKERS.test(text);
}

function listsMultipleCountriesIncludingBY(text) {
  if (!listsBelarus(text)) return false;
  return MULTI_COUNTRY_LIST.test(text) || /\b(and|\/|\|)\b.*belarus/i.test(text);
}

function isKzOnlyRemote(text, remoteFlag) {
  if (KZ_ONLY_MARKERS.test(text)) return true;
  if (!remoteFlag && !REMOTE_MARKERS.test(text)) return false;
  // "Remote" + only KZ geo, no BY/CIS/worldwide
  if (REMOTE_MARKERS.test(text) && KZ_MARKERS.test(text)) {
    if (listsBelarus(text) || CIS_MARKERS.test(text)) return false;
    if (/\b(anywhere|worldwide|global|emea|europe)\b/i.test(text)) return false;
    if (!MULTI_COUNTRY_LIST.test(text) && !/\b(and|\/)\b/i.test(text.split("remote")[1] || ""))
      return true;
  }
  return false;
}

/**
 * @param {object} job
 * @param {object} [company] watchlist entry (region, ruCore)
 * @returns {{ status: string, rank: number, applyable_from_by: boolean, reason: string }}
 */
export function classifyKzEligibility(job, company = {}) {
  const text = haystack(job);
  const isKzCompany = company.region === "KZ" || company.priority === "KZ" || (company.channels || []).includes("KZ");

  if (!isKzCompany && !KZ_MARKERS.test(text)) {
    return {
      status: KZ_STATUS.UNKNOWN,
      rank: KZ_STATUS_RANK[KZ_STATUS.UNKNOWN],
      applyable_from_by: false,
      reason: "not_kz_channel",
    };
  }

  if (OFFICE_MARKERS.test(text) && !REMOTE_MARKERS.test(text) && !HYBRID_MARKERS.test(text)) {
    return {
      status: KZ_STATUS.OFFICE_KZ,
      rank: KZ_STATUS_RANK[KZ_STATUS.OFFICE_KZ],
      applyable_from_by: false,
      reason: "office_kz",
    };
  }

  if (HYBRID_MARKERS.test(text) && KZ_MARKERS.test(text)) {
    return {
      status: KZ_STATUS.HYBRID_KZ,
      rank: KZ_STATUS_RANK[KZ_STATUS.HYBRID_KZ],
      applyable_from_by: false,
      reason: "hybrid_kz",
    };
  }

  if (isKzOnlyRemote(text, job.remote)) {
    return {
      status: KZ_STATUS.REMOTE_KZ_ONLY,
      rank: KZ_STATUS_RANK[KZ_STATUS.REMOTE_KZ_ONLY],
      applyable_from_by: false,
      reason: "remote_kz_only",
    };
  }

  if (listsMultipleCountriesIncludingBY(text) || (listsBelarus(text) && REMOTE_MARKERS.test(text))) {
    return {
      status: KZ_STATUS.REMOTE_BY,
      rank: KZ_STATUS_RANK[KZ_STATUS.REMOTE_BY],
      applyable_from_by: true,
      reason: "belarus_listed",
    };
  }

  if (listsBelarus(text)) {
    return {
      status: KZ_STATUS.REMOTE_BY,
      rank: KZ_STATUS_RANK[KZ_STATUS.REMOTE_BY],
      applyable_from_by: true,
      reason: "belarus_mentioned",
    };
  }

  if (CIS_MARKERS.test(text) && !BY_EXCLUDED.test(text)) {
    return {
      status: KZ_STATUS.REMOTE_CIS,
      rank: KZ_STATUS_RANK[KZ_STATUS.REMOTE_CIS],
      applyable_from_by: true,
      reason: "cis_remote",
    };
  }

  // Remote flag from ATS without geo → do not assume international
  if (job.remote === true && isKzCompany && KZ_MARKERS.test(text) && !listsBelarus(text)) {
    return {
      status: KZ_STATUS.UNKNOWN,
      rank: KZ_STATUS_RANK[KZ_STATUS.UNKNOWN],
      applyable_from_by: false,
      reason: "remote_flag_without_by_geo",
    };
  }

  if (KZ_MARKERS.test(text) && !REMOTE_MARKERS.test(text) && !HYBRID_MARKERS.test(text)) {
    return {
      status: KZ_STATUS.OFFICE_KZ,
      rank: KZ_STATUS_RANK[KZ_STATUS.OFFICE_KZ],
      applyable_from_by: false,
      reason: "kz_location_no_remote",
    };
  }

  return {
    status: KZ_STATUS.UNKNOWN,
    rank: KZ_STATUS_RANK[KZ_STATUS.UNKNOWN],
    applyable_from_by: false,
    reason: "needs_recruiter_check",
  };
}

/** Sort key: eligibility rank, then ruCore boost for UNKNOWN, then date */
export function kzJobSortKey(job, company = {}) {
  const rank = job.kz_eligibility_rank ?? KZ_STATUS_RANK[KZ_STATUS.UNKNOWN];
  const ruBoost =
    company.ruCore && job.kz_eligibility === KZ_STATUS.UNKNOWN ? -0.5 : 0;
  return rank + ruBoost;
}

export function annotateKzJob(job, company) {
  const el = classifyKzEligibility(job, company);
  return {
    ...job,
    kz_eligibility: el.status,
    kz_eligibility_rank: el.rank,
    kz_applyable_from_by: el.applyable_from_by,
    kz_eligibility_reason: el.reason,
    kz_ru_core: company.ruCore ?? false,
  };
}
