"use client";

import { useState, useEffect } from "react";

interface Photo {
  src: string;
  alt: string;
  caption: string;
}

interface EventGroup {
  tag: string;
  isWinner?: boolean;
  title: string;
  subtitle: string;
  photos: Photo[];
}

const EVENTS: EventGroup[] = [
  {
    tag: "Top 10 Finalist • Hackathon Event",
    isWinner: true,
    title: "Vibe Coders Hackathon 3 (VCH3)",
    subtitle:
      "Calcutta AI Club • Manyavar Presents • AI-Assisted Procurement • Top 10 Finalist",
    photos: [
      {
        src: "/gallery/VCH3/vch3-rank-1-leaderboard.jpg",
        alt: "TerminaLABS on Top 10 Finalists leaderboard at Vibe Coders Hackathon 3",
        caption: "Top 10 Finalists Leaderboard – AI-assisted procurement project",
      },
      {
        src: "/gallery/VCH3/vch3-table-10-problem-statement.jpg",
        alt: "Table 10 building AI-assisted procurement on GitHub",
        caption: "Table 10: Building AI-assisted procurement on GitHub",
      },
      {
        src: "/gallery/VCH3/vch3-team-building.jpg",
        alt: "terminaLABS team building at Vibe Coders Hackathon 3",
        caption: "Team deep in the zone shipping the project",
      },
      {
        src: "/gallery/VCH3/vch3-workstation-webcam-selfie.jpg",
        alt: "Workstation selfie during the build sprint",
        caption: "Workstation selfie during the build sprint",
      },
      {
        src: "/gallery/VCH3/vch3-participant-badges.jpg",
        alt: "Participant badges at Vibe Coders Hackathon 3 by Calcutta AI Club",
        caption: "Participant ID badges – Calcutta AI Club & Manyavar",
      },
      {
        src: "/gallery/VCH3/vch3-finals-pitch.jpg",
        alt: "Auditorium pitch and presentations at VCH3",
        caption: "Final pitch session & presentations in front of the judges",
      },
      {
        src: "/gallery/VCH3/vch3-hackathon-hall-wide.jpg",
        alt: "Vibe Coders Hackathon 3 venue buzzing with builders",
        caption: "Vibe Coders Hackathon 3 venue buzzing with builders",
      },
      {
        src: "/gallery/VCH3/vch3-mcdonalds-fuel.jpg",
        alt: "Hackathon fuel: McDonald's burgers, fries and drinks",
        caption: "Hackathon fuel: McDonald's burgers, fries & drinks",
      },
      {
        src: "/gallery/VCH3/vch3-team-night-selfie.jpg",
        alt: "terminaLABS squad after Vibe Coders Hackathon 3",
        caption: "terminaLABS squad celebrating after a long hackathon night",
      },
      {
        src: "/gallery/VCH3/vch3-hackathon-vibe.jpg",
        alt: "Don't ask how it works, ask if it works - Calcutta AI Club",
        caption:
          'The hacker ethos: "Don\'t ask how it works, ask if it works"',
      },
    ],
  },
  {
    tag: "Hackathon Event",
    title: "NASA Space Apps Challenge 2026",
    subtitle:
      "Haldia • Global Hackathon • Building Base Station & competing together",
    photos: [
      {
        src: "/gallery/NasaSpaceApps/nasa-team-hall.jpg",
        alt: "terminaLABS team at NASA Space Apps Challenge 2026",
        caption: "terminaLABS team at NASA Space Apps Challenge 2026",
      },
      {
        src: "/gallery/NasaSpaceApps/nasa-participant-badges.jpg",
        alt: "Official NASA Space Apps Challenge participant ID badges",
        caption: "Official NASA Space Apps Challenge participant ID badges",
      },
      {
        src: "/gallery/NasaSpaceApps/nasa-base-station-demo.jpg",
        alt: "Project demo: Base Station space simulation in Unity",
        caption: "Project demo: Base Station space simulation in Unity",
      },
      {
        src: "/gallery/NasaSpaceApps/nasa-team-auditorium.jpg",
        alt: "Team members attending NASA Space Apps Challenge",
        caption: "Team members at NASA Space Apps Challenge",
      },
      {
        src: "/gallery/NasaSpaceApps/nasa-unity-code.jpg",
        alt: "Developing and scripting Base Station in Unity and C#",
        caption: "Developing and scripting Base Station in Unity & C#",
      },
      {
        src: "/gallery/NasaSpaceApps/nasa-finals-stage.jpg",
        alt: "Auditorium stage during the challenge finals",
        caption: "Auditorium finals & challenge presentations",
      },
    ],
  },
  {
    tag: "Hackathon Event",
    title: "Hacktoberfest HackDay 2026",
    subtitle:
      "Haldia • MLH Partnered • Building, shipping, and competing together",
    photos: [
      {
        src: "/gallery/1793442064993.jpg",
        alt: "Hacktoberfest HackDay 2026 builder community group photo",
        caption: "The builder community at Hacktoberfest HackDay 2026",
      },
      {
        src: "/gallery/1793532453406.jpg",
        alt: "Team FALCON building FalconQuiz at Hacktoberfest HackDay 2026",
        caption: "Team FALCON building at Hacktoberfest HackDay 2026",
      },
      {
        src: "/gallery/1793532457347.jpg",
        alt: "Project demo: QUIZZY – Generate Quizzes from Notes",
        caption: "Project demo: QUIZZY running on laptop & mobile",
      },
      {
        src: "/gallery/1793442062906.jpg",
        alt: "Participant ID badges & setup at Hacktoberfest HackDay 2026",
        caption: "Participant badges & workstation setup",
      },
      {
        src: "/gallery/1793442061445.jpg",
        alt: "Hacktoberfest 2026, MLH, and DEV stickers and swag",
        caption: "Official Hacktoberfest, MLH & DEV swag and badges",
      },
      {
        src: "/gallery/1793532454811.jpg",
        alt: "Pizza break and nonstop hacking session",
        caption: "Fueling up: pizza, drinks & nonstop building",
      },
    ],
  },
];

export default function GalleryClient() {
  const [lightbox, setLightbox] = useState<Photo | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  return (
    <>
      <section className="gallery-section">
        <div className="wrap">
          {EVENTS.map((ev, evIdx) => (
            <div key={ev.title}>
              <div className={`event-header${evIdx > 0 ? " second" : ""}`}>
                <span className={`event-tag${ev.isWinner ? " winner" : ""}`}>
                  {ev.tag}
                </span>
                <h2>{ev.title}</h2>
                <p className="event-sub">{ev.subtitle}</p>
              </div>

              <div className="gallery-grid">
                {ev.photos.map((photo) => (
                  <div
                    key={photo.src}
                    className="card"
                    onClick={() => setLightbox(photo)}
                  >
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                    <div className="caption">{photo.caption}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {lightbox && (
        <div
          className="lightbox"
          onClick={(e) => {
            if ((e.target as HTMLElement).tagName !== "IMG") {
              setLightbox(null);
            }
          }}
        >
          <button
            className="lightbox-close"
            aria-label="Close"
            onClick={() => setLightbox(null)}
          >
            &times;
          </button>
          <img src={lightbox.src} alt={lightbox.alt} />
          <div className="lightbox-caption">{lightbox.caption}</div>
        </div>
      )}
    </>
  );
}
