"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface Slide {
  src: string;
  alt: string;
  event: string;
  badge?: string;
}

const SLIDES: Slide[] = [
  {
    src: "/gallery/VCH3/vch3-rank-1-leaderboard.jpg",
    alt: "Top 10 Finalists leaderboard at VCH3",
    event: "Vibe Coders Hackathon 3",
    badge: "Top 10 Finalist",
  },
  {
    src: "/gallery/VCH3/vch3-team-building.jpg",
    alt: "Team building at VCH3",
    event: "Vibe Coders Hackathon 3",
    badge: "Top 10 Finalist",
  },
  {
    src: "/gallery/VCH3/vch3-finals-pitch.jpg",
    alt: "Finals pitch at VCH3",
    event: "Vibe Coders Hackathon 3",
    badge: "Top 10 Finalist",
  },
  {
    src: "/gallery/NasaSpaceApps/nasa-team-hall.jpg",
    alt: "Team at NASA Space Apps Challenge",
    event: "NASA Space Apps Challenge 2026",
  },
  {
    src: "/gallery/NasaSpaceApps/nasa-base-station-demo.jpg",
    alt: "Base Station demo in Unity",
    event: "NASA Space Apps Challenge 2026",
  },
  {
    src: "/gallery/NasaSpaceApps/nasa-finals-stage.jpg",
    alt: "Finals stage at NASA Space Apps",
    event: "NASA Space Apps Challenge 2026",
  },
  {
    src: "/gallery/1793442064993.jpg",
    alt: "Builder community group photo",
    event: "Hacktoberfest HackDay 2026",
  },
  {
    src: "/gallery/1793532453406.jpg",
    alt: "Team FALCON building",
    event: "Hacktoberfest HackDay 2026",
  },
  {
    src: "/gallery/1793532457347.jpg",
    alt: "QUIZZY project demo",
    event: "Hacktoberfest HackDay 2026",
  },
];

export default function Carousel() {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const busyRef = useRef(false);
  const touchStartRef = useRef<number | null>(null);

  const goTo = useCallback((n: number) => {
    if (busyRef.current) return;
    setCur((prev) => {
      const next = (n + SLIDES.length) % SLIDES.length;
      if (next === prev) return prev;
      busyRef.current = true;
      setTimeout(() => {
        busyRef.current = false;
      }, 550);
      return next;
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      goTo(cur + 1);
    }, 4500);
    return () => clearInterval(timer);
  }, [cur, paused, goTo]);

  return (
    <>
      <div
        className="carousel"
        id="hlCarousel"
        tabIndex={0}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            goTo(cur - 1);
            e.preventDefault();
          } else if (e.key === "ArrowRight") {
            goTo(cur + 1);
            e.preventDefault();
          }
        }}
        onTouchStart={(e) => {
          touchStartRef.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartRef.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartRef.current;
          if (Math.abs(dx) > 40) {
            goTo(cur + (dx < 0 ? 1 : -1));
          }
          touchStartRef.current = null;
        }}
      >
        {SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            className={`carousel-slide${idx === cur ? " active" : ""}`}
            data-event={slide.event}
          >
            <img src={slide.src} alt={slide.alt} />
            <div className="carousel-label">
              {slide.event}
              {slide.badge && <span className="hl-badge">{slide.badge}</span>}
            </div>
          </div>
        ))}

        <button
          className="carousel-arrow prev"
          aria-label="Previous"
          onClick={() => goTo(cur - 1)}
        >
          <svg viewBox="0 0 24 24">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button
          className="carousel-arrow next"
          aria-label="Next"
          onClick={() => goTo(cur + 1)}
        >
          <svg viewBox="0 0 24 24">
            <polyline points="9 6 15 12 9 18" />
          </svg>
        </button>
      </div>

      <div className="carousel-dots">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Slide ${idx + 1}`}
            className={idx === cur ? "active" : ""}
            onClick={() => goTo(idx)}
          />
        ))}
      </div>
    </>
  );
}
