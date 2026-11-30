import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Submissions – terminaLABS",
  description:
    "Hackathon submissions, live projects, source code, and demo videos by terminaLABS.",
};

export default function SubmissionsPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <h1>Submissions</h1>
          <p>
            Working software, source code repositories, and demo videos from the
            hackathons we compete in. Every project built to win.
          </p>
        </div>
      </section>

      <section className="submissions-section">
        <div className="wrap">
          <div className="submissions-list">
            {/* Submission 1: CAIC VCH3 */}
            <article className="submission-card">
              <div>
                <span className="event-tag winner">
                  Top 10 Finalist • Calcutta AI Club
                </span>
                <h2>AI-Assisted Procurement (CAIC - VCH3)</h2>
              </div>
              <p>
                An intelligent procurement automation platform built for Vibe
                Coders Hackathon 3 (presented by Manyavar &amp; Calcutta AI Club).
                Streamlines B2B supply chain orders, vendor evaluations, and
                purchasing workflows with AI assistance.
              </p>
              <div className="project-links">
                <a
                  href="https://www.youtube.com/watch?v=Rtpz_nDCpQo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-btn youtube"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <span>Watch Demo</span>
                </a>
                <a
                  href="https://github.com/Hello-Mirage/CAICHackathon211126"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-btn secondary"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub Repository</span>
                </a>
              </div>
            </article>

            {/* Submission 2: NASA Space Apps Challenge */}
            <article className="submission-card">
              <div>
                <span className="event-tag">NASA Space Apps Challenge 2026</span>
                <h2>Base Station (NASA Space Apps)</h2>
              </div>
              <p>
                An interactive space simulation and lunar base exploration
                experience developed in Unity &amp; C# for NASA Space Apps
                Challenge 2026 Haldia. Features celestial physics, interactive
                rover controls, and mission objective tracking.
              </p>
              <div className="project-links">
                <a
                  href="https://www.youtube.com/watch?v=6RYW5jmhdDU"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-btn youtube"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <span>Watch Demo</span>
                </a>
                <a
                  href="https://drive.google.com/drive/folders/1_k4cYqi7xgI_Rzgt5hbeZQFEUCaOufNx?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-btn secondary"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7.71 3.5L1.15 15l3.43 6 6.55-11.5L7.71 3.5zm4.86 6.5l-3.43 6h13.71l3.43-6H12.57zm3.72-6.5l-6.56 11.5 3.43 6 6.56-11.5-3.43-6z" />
                  </svg>
                  <span>Project Files (Google Drive)</span>
                </a>
              </div>
            </article>

            {/* Submission 3: MLH Hacktoberfest HackDay */}
            <article className="submission-card">
              <div>
                <span className="event-tag">Hacktoberfest HackDay 2026 • MLH</span>
                <h2>FalconQuiz (Team FALCON)</h2>
              </div>
              <p>
                An automated quiz generator and revision platform that converts
                user lecture notes, text files, and documents into interactive
                quizzes with scoring, active recall questions, and real-time
                knowledge testing.
              </p>
              <div className="project-links">
                <a
                  href="https://team-falcon.onrender.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-btn primary"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                  </svg>
                  <span>Live Application</span>
                </a>
                <a
                  href="https://github.com/Hello-Mirage/Team-Falcon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-btn secondary"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub Repository</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
