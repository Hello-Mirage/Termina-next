"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header>
      <div className="wrap">
        <Link className="logo" href="/">
          <img className="mark" src="/Logo.png" alt="terminaLABS logo" />
          <span>
            termina<b>LABS</b>
          </span>
        </Link>
        <nav>
          <Link
            href="/"
            className={`nav-link${pathname === "/" ? " active" : ""}`}
          >
            Home
          </Link>
          <Link
            href="/gallery"
            className={`nav-link${pathname === "/gallery" ? " active" : ""}`}
          >
            Gallery
          </Link>
          <Link
            href="/submissions"
            className={`nav-link${pathname === "/submissions" ? " active" : ""}`}
          >
            Submissions
          </Link>
          {isHome ? (
            <a className="btn sm" href="#join">
              Join us
            </a>
          ) : (
            <a
              className="btn sm"
              href="https://docs.google.com/forms/d/e/1FAIpQLSczGqU0_Ubr8eA2FXg9FSTnnynZf6ieh0U82Xf_xWkd49esuQ/viewform?usp=publish-editor"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join us
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
