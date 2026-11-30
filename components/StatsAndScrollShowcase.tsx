"use client";

import { useEffect, useRef, useState } from "react";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sub: string;
  accent?: "gold" | "blue";
}

const STATS: StatItem[] = [
  { value: 1, suffix: "", label: "Month", sub: "Since launch", accent: "gold" },
  { value: 5, suffix: "", label: "Hackathons", sub: "Entered & shipped" },
  { value: 4, suffix: "×", label: "Finalists", sub: "Top-tier finishes", accent: "blue" },
  { value: 50, suffix: "+", label: "Members", sub: "& more joining", accent: "gold" },
];

export function StatsShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState<number[]>(() => STATS.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      setCounts(STATS.map((s) => s.value));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const duration = 900;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCounts(STATS.map((s) => Math.round(s.value * eased)));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`stats-grid ${visible ? "is-visible" : ""}`}
      aria-label="terminaLABS milestones"
    >
      {STATS.map((stat, i) => (
        <div
          key={stat.label}
          className={`stat-card ${stat.accent ? `accent-${stat.accent}` : ""}`}
          style={{ transitionDelay: `${i * 80}ms` }}
        >
          <div className="stat-num">
            {counts[i]}
            <span>{stat.suffix}</span>
          </div>
          <div className="stat-label">{stat.label}</div>
          <div className="stat-sub">{stat.sub}</div>
        </div>
      ))}
    </div>
  );
}

interface ScrollPhotoStripProps {
  images: string[];
}

export function ScrollPhotoStrip({ images }: ScrollPhotoStripProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);

    let raf = 0;
    const updateParallax = () => {
      const track = trackRef.current;
      if (!track || !el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.max(-1, Math.min(1, (vh - rect.top) / (vh + rect.height) - 0.5));
      track.style.setProperty("--scroll-shift", `${(progress * -48).toFixed(1)}px`);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (images.length === 0) return null;

  return (
    <div
      ref={sectionRef}
      className={`scroll-photos ${visible ? "is-visible" : ""}`}
    >
      <div ref={trackRef} className="scroll-photos-track">
        {images.map((src, idx) => (
          <figure
            key={src}
            className="scroll-photo-card"
            style={{ transitionDelay: `${Math.min(idx, 5) * 90}ms` }}
          >
            <img
              src={src}
              alt={`terminaLABS hackathon moment ${idx + 1}`}
              loading="lazy"
            />
          </figure>
        ))}
      </div>
    </div>
  );
}
