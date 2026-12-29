"use client";

import { useEffect, type RefObject } from "react";
import { useLocation } from "@/lib/router-compat";

type Rgb = [number, number, number, number];

function parseRgb(input: string): Rgb | null {
  const m = input.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
  if (p.length < 3 || p.some((n) => Number.isNaN(n))) return null;
  return [p[0], p[1], p[2], p[3] ?? 1];
}

function isOrange(r: number, g: number, b: number) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max === 0 ? 0 : (max - min) / max;
  return r > 175 && g > 85 && g < 220 && b < 190 && r > g && g >= b - 8 && sat > 0.16;
}

const SKIP = ".st-header, .st-logo, .st-header-cta, .st-cursor, .st-skip, .bt-curtain";

function sampleSurface(x: number, y: number): Rgb | "media" | null {
  const stack = document.elementsFromPoint(x, y);
  for (const el of stack) {
    if (el.closest(SKIP)) continue;
    if (el instanceof HTMLImageElement || el instanceof HTMLVideoElement || el instanceof HTMLCanvasElement) {
      return "media";
    }
    let node: Element | null = el;
    while (node && node !== document.documentElement) {
      const style = getComputedStyle(node);
      if (style.backgroundImage && style.backgroundImage !== "none") {
        const rgb = parseRgb(style.backgroundColor);
        if (rgb && rgb[3] > 0.45) return rgb;
        return "media";
      }
      const rgb = parseRgb(style.backgroundColor);
      if (rgb && rgb[3] > 0.45) return rgb;
      node = node.parentElement;
    }
  }
  return parseRgb(getComputedStyle(document.body).backgroundColor);
}

function applyTone() {
  const logo = document.querySelector(".studio .st-logo");
  if (!(logo instanceof HTMLElement)) return;

  const logoBox = logo.getBoundingClientRect();
  const logoSample = sampleSurface(logoBox.left + Math.min(18, logoBox.width / 2), logoBox.top + logoBox.height / 2);

  let logoTone: "orange" | "ink" = "orange";
  if (logoSample && logoSample !== "media" && isOrange(logoSample[0], logoSample[1], logoSample[2])) {
    logoTone = "ink";
  }

  logo.dataset.tone = logoTone;
}

/** Keeps the orange wordmark readable on cream, orange and dark surfaces. */
export function useHeaderTone(headerRef: RefObject<HTMLElement | null>) {
  const { pathname } = useLocation();
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    let raf = 0;
    const tick = () => {
      raf = 0;
      applyTone();
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    applyTone();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const t1 = window.setTimeout(schedule, 80);
    const t2 = window.setTimeout(schedule, 400);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [headerRef, pathname]);
}
