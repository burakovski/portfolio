/** Gap between full-viewport sections (not inner grids). */
export function getPanelGap(rail: HTMLElement): number {
  const styles = getComputedStyle(rail);
  const raw = styles.columnGap || styles.gap || "0";
  const n = parseFloat(raw);
  return Number.isFinite(n) ? n : 0;
}

export function getPanelStride(rail: HTMLElement): number {
  return (rail.clientWidth || 1) + getPanelGap(rail);
}

export function panelOffset(index: number, rail: HTMLElement): number {
  return index * getPanelStride(rail);
}
