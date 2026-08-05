"use client";

import { usePathname } from "next/navigation";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { takeCaseCoverEnter } from "@/lib/case-enter";
import { cn } from "@/lib/utils";

const OUT_MS = 300;
const IN_MS = 400;

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [current, setCurrent] = useState(children);
  const [next, setNext] = useState<ReactNode | null>(null);
  const [mode, setMode] = useState<"normal" | "cover">("normal");
  const [fade, setFade] = useState(false);

  const lastPath = useRef(pathname);

  const latestChildren = useRef(children);
  const runId = useRef(0);

  useEffect(() => {
    latestChildren.current = children;
  }, [children]);

  useLayoutEffect(() => {
    if (pathname === lastPath.current) {
      return;
    }

    lastPath.current = pathname;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Cover → case: don't fade out showcase text; just overlay case page on top.
    const isCover = !reduce && takeCaseCoverEnter(pathname);
    if (reduce) {
      queueMicrotask(() => {
        setMode("normal");
        setFade(false);
        setNext(null);
        setCurrent(latestChildren.current);
      });
      setTimeout(() => window.scrollTo(0, 0), 0);
      return;
    }

    queueMicrotask(() => {
      setMode(isCover ? "cover" : "normal");
      setFade(false);
      setNext(latestChildren.current);
    });

    // Ensure new route paints at top of the stack.
    window.scrollTo(0, 0);

    if (isCover) {
      // keep old for one frame; then drop it — reset mode or current stays
      // pointer-events:none via --behind after next unmounts
      requestAnimationFrame(() => {
        setCurrent(latestChildren.current);
        setNext(null);
        setFade(false);
        setMode("normal");
      });
      return;
    }

    // Normal: fade old out + fade new in
    const id = ++runId.current;
    requestAnimationFrame(() => {
      if (id !== runId.current) return;
      setFade(true);
    });

    const doneAt = window.setTimeout(() => {
      if (id !== runId.current) return;
      setCurrent(latestChildren.current);
      setNext(null);
      setFade(false);
      setMode("normal");
    }, OUT_MS + IN_MS);

    return () => window.clearTimeout(doneAt);
  }, [pathname]);

  return (
    <div className="page-transition">
      <div
        className={cn(
          "page-transition__current",
          mode === "normal" && fade && "page-transition__current--fade",
          mode === "cover" && "page-transition__current--behind",
        )}
      >
        {current}
      </div>
      {next ? (
        <div
          className={cn(
            "page-transition__next",
            mode === "cover"
              ? "page-transition__next--cover"
              : fade
                ? "page-transition__next--fade"
                : "",
          )}
        >
          {next}
        </div>
      ) : null}
    </div>
  );
}
