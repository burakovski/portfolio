/**
 * Vacancy blacklist — single source for scripts.
 * Rules: `.cursor/rules/vacancy-search.mdc` § Black List
 *
 * Black List > Match Score: blocked → no letter, no main/reserve output.
 */

export const BLACKLIST_CATEGORY = {
  IGAMING: "igaming",
  GAMEDEV: "gamedev",
  MARKETING_DESIGN: "marketing_design",
  MOTION_3D: "motion_3d",
  AGENCY_PRODUCTION: "agency_production",
};

/** Roles always excluded (title is primary signal). */
const BLOCKED_ROLE_TITLE =
  /\b(graphic\s*designer|marketing\s*designer|communication\s*designer|brand\s*designer|visual\s*designer|creative\s*designer|motion\s*designer|motion\s*graphics?\s*designer|3d\s*designer|3d\s*artist|art\s*director|performance\s*designer|interior\s*designer|гейм\s*дизайн|game\s*designer|game\s*ui|level\s*designer|liveops|monetization\s*designer|economy\s*designer|illustrator|animator|vfx\s*artist|video\s*designer|моушн|графическ(?:ий|ого)\s*дизайн(?:ер)?|маркетинг(?:овый|-)?\s*дизайн(?:ер)?|бренд\s*дизайн(?:ер)?|коммуникацион(?:ный|-)?\s*дизайн(?:ер)?|3d\s*художник|иллюстратор)/i;

/** Game / gambling industry — company or JD (even if title = Product Designer). */
const IGAMING_INDUSTRY =
  /\b(i[\s-]?gaming|online\s*casino|casino|gambling|betting|sportsbook|bookmaker|букмекер|ставк(?:и|а)|sport\s*bet|poker|slots?|slot\s*machine|азартн|fantasy\s*sport|sweepstakes|1xbet|betsson|pin[\s-]?up|parimatch|fonbet|melbet|mostbet|ggbet|pokerstars|bet365|draftkings|fanduel|spinbetter|igaming)/i;

const GAMEDEV_INDUSTRY =
  /\b(gamedev|game\s*dev|game\s*studio|game\s*publisher|игров(?:ая|ой|ые)\s*студ|разработк(?:а|и)\s*игр|mobile\s*games?|pc\s*games?|console\s*games?|browser\s*games?|playrix|wargaming|supercell|king\.com|riot\s*games|blizzard|epic\s*games|unity\s*technologies|roblox|miHoYo|hoyoverse|gameloft|zynga|nintendo|cd\s*projekt|rockstar|valve|bilibili\s*games|mytona|g5\s*entertainment|saber\s*interactive|owlcat|tinybuild|overgear|кефир|kufar\s*games)/i;

/** Title hints for game roles (not product UX on non-game product). */
const GAMEDEV_TITLE =
  /\b(game\s*design|game\s*ui|game\s*ux|level\s*design|liveops|monetization|economy\s*design|narrative\s*design|игров(?:ой|ого|ая)\s*(?:ux|ui|дизайн)|ux\/ui\s*roblox|roblox\s*studio|ui\/ux\s*roblox|gamedev|game\s*artist)/i;

/** PD role with primary marketing/motion/3D focus in JD — exclude. */
const PD_MAJOR_MARKETING_JD =
  /(основн(?:ой|ая|ые|ым|ом|ую|ое)\s*(?:фокус|задач|обязанност)[\s\S]{0,60}(?:брендинг|brand(?:ing)?|маркетинг|marketing|реклам|баннер|motion|3d|smm|креатив)|primary\s*focus[\s\S]{0,60}(?:brand(?:ing)?|marketing|advertis|banner|motion|3d)|(?:брендинг|рекламные\s*материалы|marketing\s*materials|brand\s*identity)[\s\S]{0,40}(?:основн|primary|главн|main\s*focus)|(?:motion|3d|брендинг)[\s\S]{0,25}(?:80|70|60|50)\s*%|>\s*50\s*%.{0,20}(?:marketing|brand|motion|3d|баннер))/i;

/** Agency production stream — only when explicit in title/JD. */
const AGENCY_PRODUCTION =
  /\b(лендинг(?:и)?|landing\s*page(?:s)?|баннер(?:ы)?|banner(?:s)?|email[\s-]?design|презентаци(?:я|и)|smm[\s-]?design|полиграф|only\s*landings|поток\s*лендингов)/i;

const PRODUCT_DESIGN_TITLE =
  /product\s*design|product\s*designer|продуктов(?:ый|ого)?\s*дизайн|ux\/ui|ux\s*design|ui\s*design|experience\s*design|design\s*system|interaction\s*design|ux[\s-]?ui|дизайнер\s*интерф/i;

function haystack({ title = "", company = "", description = "" } = {}) {
  return [title, company, description].filter(Boolean).join("\n");
}

/**
 * @returns {{ blocked: boolean, category: string|null, reason: string }}
 */
export function checkVacancyBlacklist(job = {}) {
  const title = job.title || "";
  const company = job.company || "";
  const text = haystack(job);
  const isPd = PRODUCT_DESIGN_TITLE.test(title);

  if (BLOCKED_ROLE_TITLE.test(title)) {
    return { blocked: true, category: categoryForRole(title), reason: "blocked_role_title" };
  }

  if (GAMEDEV_TITLE.test(title)) {
    return { blocked: true, category: BLACKLIST_CATEGORY.GAMEDEV, reason: "gamedev_title" };
  }

  if (IGAMING_INDUSTRY.test(text)) {
    return { blocked: true, category: BLACKLIST_CATEGORY.IGAMING, reason: "igaming_industry" };
  }

  if (GAMEDEV_INDUSTRY.test(text)) {
    return { blocked: true, category: BLACKLIST_CATEGORY.GAMEDEV, reason: "gamedev_industry" };
  }

  if (isPd && PD_MAJOR_MARKETING_JD.test(text)) {
    return { blocked: true, category: BLACKLIST_CATEGORY.MARKETING_DESIGN, reason: "pd_major_marketing_motion_3d" };
  }

  if (!isPd && AGENCY_PRODUCTION.test(text) && /designer|дизайн/i.test(title)) {
    return { blocked: true, category: BLACKLIST_CATEGORY.AGENCY_PRODUCTION, reason: "agency_production" };
  }

  return { blocked: false, category: null, reason: "ok" };
}

function categoryForRole(title) {
  if (/motion|моушн|animator|video/i.test(title)) return BLACKLIST_CATEGORY.MOTION_3D;
  if (/3d|illustrat|vfx/i.test(title)) return BLACKLIST_CATEGORY.MOTION_3D;
  if (/game|игров|liveops|level/i.test(title)) return BLACKLIST_CATEGORY.GAMEDEV;
  return BLACKLIST_CATEGORY.MARKETING_DESIGN;
}

/** For design-title funnel in search scripts. */
export function isDesignTitleAllowed(title, company = "") {
  if (!title) return false;
  const r = checkVacancyBlacklist({ title, company });
  return !r.blocked;
}

export function annotateBlacklist(job) {
  const bl = checkVacancyBlacklist(job);
  return {
    ...job,
    blacklist_blocked: bl.blocked,
    blacklist_category: bl.category,
    blacklist_reason: bl.reason,
  };
}
