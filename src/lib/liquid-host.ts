"use client";

import { LiquidDistort } from "liquid-distort";

export type LiquidHost = HTMLElement & {
  __liquidDistort?: LiquidDistort;
  /** Сохранённый `url(#…)` — снимаем в покое, иначе SVG-filter даёт левый шов. */
  __liquidFilterUrl?: string;
};

const CURSOR_LG = Math.round(96 * 2.2);
export const LIQUID_RADIUS = (CURSOR_LG / 2) * 1.5;
export const LIQUID_STRENGTH = 100;

const FILTER_PAD = "25%";

function expandFilterRegion(el: LiquidHost) {
  const id = el.__liquidFilterUrl?.match(/url\(#([^)]+)\)/)?.[1];
  const filter = id ? document.getElementById(id) : null;
  if (!filter) return;
  // Больше элемента — меньше клипа displacement по краям
  filter.setAttribute("x", `-${FILTER_PAD}`);
  filter.setAttribute("y", `-${FILTER_PAD}`);
  filter.setAttribute("width", "150%");
  filter.setAttribute("height", "150%");
}

function setFilterAttached(el: LiquidHost, on: boolean) {
  if (!el.__liquidFilterUrl) return;
  const next = on ? el.__liquidFilterUrl : "";
  if (el.style.filter !== next) el.style.filter = next;
}

/** Permanent liquid на одном слое. В покое filter снят — без левого шва. */
export function mountPermanentLiquid(el: LiquidHost) {
  const w = el.getBoundingClientRect().width || window.innerWidth;
  const resolution = w >= 1200 ? 0.18 : 0.35;

  const effect = new LiquidDistort(el, {
    radius: LIQUID_RADIUS,
    strength: 0,
    mode: "swirl",
    shape: "circle",
    falloff: "linear",
    trigger: "always",
    spring: false,
    follow: 0.96,
    decay: 0,
    velocityBoost: 0,
    resolution,
    tail: 0,
  });

  el.__liquidDistort = effect;
  el.__liquidFilterUrl = el.style.filter;
  el.dataset.liquidPermanent = "1";
  el.dataset.liquidOn = "0";
  expandFilterRegion(el);
  // strength 0 + filter attached = шов слева; снимаем до hover
  setFilterAttached(el, false);

  return () => {
    delete el.__liquidDistort;
    delete el.__liquidFilterUrl;
    delete el.dataset.liquidPermanent;
    delete el.dataset.liquidOn;
    effect.destroy();
  };
}

export function setHostsLiquid(
  nodes: Iterable<LiquidHost>,
  strength: number,
  radius: number,
) {
  for (const node of nodes) {
    const w = node.getBoundingClientRect().width;
    const on = strength > 2;
    node.dataset.liquidOn = on ? "1" : "0";
    setFilterAttached(node, on);
    node.__liquidDistort?.setOptions({
      strength: on ? strength : 0,
      radius,
      resolution: w >= 1200 ? 0.18 : 0.35,
    });
  }
}

export function queryLiquidHosts(selector: string): LiquidHost[] {
  return [...document.querySelectorAll<HTMLElement>(selector)] as LiquidHost[];
}
