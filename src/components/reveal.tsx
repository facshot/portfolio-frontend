"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

/**
 * Muestra su contenido con un barrido tipo pincelada cuando entra en pantalla.
 * Los estilos viven en globals.css (.reveal / .reveal-canvas / [data-fx]) y se apagan con
 * prefers-reduced-motion.
 */
export function Reveal({
  as: Tag = "div",
  variant = "rise",
  delay = 0,
  className = "",
  fx,
  bodyClassName = "",
  children,
}: {
  as?: ElementType;
  variant?: "rise" | "canvas";
  delay?: number;
  className?: string;
  /** Entrada propia (ver [data-fx] en globals.css). Anima un hijo, no el elemento observado. */
  fx?: string;
  bodyClassName?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => {
      el.dataset.shown = "";
    };
    // Lo que ya está en pantalla al cargar aparece enseguida.
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.95 && r.bottom > 0) {
      const id = requestAnimationFrame(show);
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            show();
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style = { "--d": `${delay}ms` } as CSSProperties;

  if (fx) {
    return (
      <Tag ref={ref} data-fx={fx} className={className} style={style}>
        <div className={`fx-body ${bodyClassName}`}>{children}</div>
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref}
      className={`${variant === "canvas" ? "reveal-canvas" : "reveal"} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}
