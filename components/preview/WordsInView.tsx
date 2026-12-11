"use client";

import { useEffect, useRef, useState } from "react";

/** A heading that arrives word by word the first time it scrolls into view, like the film's headlines. */
export default function WordsInView({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setOn(true);
        io.disconnect();
      }
    }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");
  return (
    <h2 ref={ref} className={`${className ?? ""} pv-words${on ? " is-in" : ""}`} style={style} aria-label={text}>
      {words.map((w, k) => (
        <span key={k} aria-hidden className="pv-word" style={{ transitionDelay: `${k * 70}ms` }}>
          {w}
          {k < words.length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </h2>
  );
}
