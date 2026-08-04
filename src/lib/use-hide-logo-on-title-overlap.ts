"use client";

import { useLayoutEffect, useState, type RefObject } from "react";

const GAP = 12;

function rectsOverlap(a: DOMRect, b: DOMRect, gap = GAP) {
  return !(
    a.right + gap < b.left ||
    a.left > b.right + gap ||
    a.bottom + gap < b.top ||
    a.top > b.bottom + gap
  );
}

/** Hide cover logo when it collides with the bottom title. */
export function useHideLogoOnTitleOverlap(
  titleRef: RefObject<HTMLElement | null>,
  logoRef: RefObject<HTMLElement | null>,
  deps: readonly unknown[],
) {
  const [hide, setHide] = useState(false);

  useLayoutEffect(() => {
    const title = titleRef.current;
    const logo = logoRef.current;
    if (!title || !logo) {
      setHide(false);
      return;
    }

    const check = () => {
      setHide(
        rectsOverlap(
          title.getBoundingClientRect(),
          logo.getBoundingClientRect(),
        ),
      );
    };

    check();
    const ro = new ResizeObserver(check);
    ro.observe(title);
    ro.observe(logo);
    if (title.parentElement) ro.observe(title.parentElement);
    logo.addEventListener("load", check);
    window.addEventListener("resize", check);
    void document.fonts?.ready.then(check);
    return () => {
      ro.disconnect();
      logo.removeEventListener("load", check);
      window.removeEventListener("resize", check);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- caller passes explicit deps
  }, deps);

  return hide;
}
