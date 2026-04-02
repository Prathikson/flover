"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const N = 10;

export default function CursorTrail() {
  const dots = useRef<HTMLDivElement[]>([]);
  const pos  = useRef(Array.from({ length: N }, () => ({ x: -200, y: -200 })));
  const mouse = useRef({ x: -200, y: -200 });
  const raf   = useRef(0);

  useEffect(() => {
    const move = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", move);

    const hover = () => dots.current.forEach((d, i) => {
      if (!d) return;
      gsap.to(d, { scale: 3 - i * 0.2, opacity: 0.18, duration: 0.3 });
    });
    const unhover = () => dots.current.forEach((d, i) => {
      if (!d) return;
      const base = ((N - i) / N) * 0.45;
      gsap.to(d, { scale: 1, opacity: base, duration: 0.3 });
    });

    const targets = document.querySelectorAll("a, button, [data-cursor]");
    targets.forEach((el) => {
      el.addEventListener("mouseenter", hover);
      el.addEventListener("mouseleave", unhover);
    });

    const loop = () => {
      pos.current[0].x += (mouse.current.x - pos.current[0].x) * 0.38;
      pos.current[0].y += (mouse.current.y - pos.current[0].y) * 0.38;
      for (let i = 1; i < N; i++) {
        pos.current[i].x += (pos.current[i-1].x - pos.current[i].x) * 0.42;
        pos.current[i].y += (pos.current[i-1].y - pos.current[i].y) * 0.42;
      }
      dots.current.forEach((d, i) => {
        if (!d) return;
        d.style.transform = `translate(${pos.current[i].x - 4}px,${pos.current[i].y - 4}px)`;
      });
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", move);
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", hover);
        el.removeEventListener("mouseleave", unhover);
      });
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block" aria-hidden>
      {Array.from({ length: N }).map((_, i) => {
        const sz  = Math.max(4, 10 - i);
        const op  = ((N - i) / N) * 0.45;
        return (
          <div key={i} ref={(el) => { if (el) dots.current[i] = el; }}
            style={{
              position: "fixed", top: 0, left: 0,
              width: sz, height: sz,
              borderRadius: "50%",
              backgroundColor: "#1a1a1a",
              opacity: op,
              mixBlendMode: "multiply",
              willChange: "transform",
              pointerEvents: "none",
            }}
          />
        );
      })}
    </div>
  );
}
