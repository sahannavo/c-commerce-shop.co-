"use client";

import { useEffect, useRef, useState } from "react";

interface TextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  staggerMs?: number;
  durationMs?: number;
  delayMs?: number;
}

export function TextReveal({
  text,
  as: Tag = "p",
  className = "",
  staggerMs = 60,
  durationMs = 650,
  delayMs = 0,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={className}
      aria-label={text}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
        >
          <span
            className="inline-block transition-all ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{
              transitionDuration: `${durationMs}ms`,
              transitionDelay: `${delayMs + index * staggerMs}ms`,
              transform: visible
                ? "translateY(0%) rotate(0deg)"
                : "translateY(115%) rotate(3deg)",
              opacity: visible ? 1 : 0,
            }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
