"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Non-fixed spacer that takes up the fixed header's real height, so page
 * content flows naturally beneath it — mirrors the source's
 * `#header-spacer` + `syncHeaderSpacerHeight()` behavior (initial sync +
 * resize listener), upgraded to a `ResizeObserver` so it also reacts to
 * content-driven height changes (e.g. language switches altering nav
 * label widths/wrapping), which `resize`-only listening would miss.
 */
export function HeaderSpacer() {
  const spacerRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState(60);

  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;

    const syncHeight = () => setHeight(header.offsetHeight);
    syncHeight();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(syncHeight);
      observer.observe(header);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", syncHeight);
    return () => window.removeEventListener("resize", syncHeight);
  }, []);

  return (
    <div
      ref={spacerRef}
      aria-hidden="true"
      style={{ height: `${height}px` }}
    ></div>
  );
}
