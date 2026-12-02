"use client";

import { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const showImmediately = () => {
      setInstant(true);
      setVisible(true);
    };

    // If the element is already in view or above the current scroll position
    // (e.g., anchor jump or scroll restoration), reveal immediately with no lag
    // when scrolling back up.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 80) {
      const frame = window.requestAnimationFrame(showImmediately);
      return () => window.cancelAnimationFrame(frame);
    }

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(showImmediately);
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0, rootMargin: "160px 0px 80px 0px" }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  const effectiveDelay = instant ? 0 : Math.min(delay, 150);

  return (
    <div
      ref={ref}
      style={effectiveDelay > 0 ? { transitionDelay: `${effectiveDelay}ms` } : undefined}
      className={`${
        instant
          ? "transition-none"
          : "transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none"
      } motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        visible ? "opacity-100 translate-y-0" : "will-change-[transform,opacity] opacity-0 translate-y-3"
      } ${className}`}
    >
      {children}
    </div>
  );
}
