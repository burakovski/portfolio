export const CASE_ENTER_KEY = "case-enter";

/** Sync flag — PageTransition reads before paint/effects race. */
let pendingCoverSlug: string | null = null;

export function armCaseCoverEnter(slug: string) {
  pendingCoverSlug = slug;
  try {
    sessionStorage.setItem(CASE_ENTER_KEY, slug);
  } catch {
    /* ignore */
  }
}

/** True once for cover→case navigation; clears pending. */
export function takeCaseCoverEnter(pathname: string): boolean {
  const slug =
    pendingCoverSlug ??
    (typeof sessionStorage !== "undefined"
      ? sessionStorage.getItem(CASE_ENTER_KEY)
      : null);
  if (!slug || pathname !== `/cases/${slug}`) return false;
  pendingCoverSlug = null;
  return true;
}

export function clearCaseCoverEnter() {
  pendingCoverSlug = null;
  try {
    sessionStorage.removeItem(CASE_ENTER_KEY);
  } catch {
    /* ignore */
  }
}
