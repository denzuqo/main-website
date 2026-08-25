"use client";

/**
 * Client island that reproduces the source's IntersectionObserver-driven
 * `.reveal` / `.reveal.is-visible` fade-and-rise-in behavior.
 *
 * Server-rendered children are passed straight through as `children`
 * (the "children as props" composition pattern), so wrapping content in
 * `<Reveal>` does not force that content's own subtree to become a
 * Client Component.
 */

import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
  type Ref,
} from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}

export function Reveal({ children, className = "", as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    // Fix: elements already inside the viewport at mount time (e.g. the
    // Hero, above the fold) must reveal immediately. IntersectionObserver
    // does report the initial intersection state, but only on its own
    // async callback timing — which can be delayed (throttled/background
    // tabs, devtools open, etc.), leaving already-visible content stuck
    // at `opacity: 0` even though nothing is actually broken. This
    // synchronous geometry check is a same-frame safety net for that
    // case only; scroll-triggered reveal for below-the-fold content
    // (and the animation itself — timing, easing, transform) is
    // untouched.
    const rect = node.getBoundingClientRect();
    const isAlreadyInViewport =
      rect.top < window.innerHeight && rect.bottom > 0 && rect.left < window.innerWidth && rect.right > 0;

    if (isAlreadyInViewport) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setIsVisible(true);
          observerInstance.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as Ref<HTMLElement>}
      className={`reveal${isVisible ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
    >
      {children}
    </Tag>
  );
}
