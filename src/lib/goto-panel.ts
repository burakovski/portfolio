/** Smooth jump to a home panel via HorizontalScroll lerp. */
export function gotoPortfolioPanel(id: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("portfolio:goto-panel", { detail: { id } }),
  );
}
