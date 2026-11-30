import type { Metadata } from "next";
import GalleryClient from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery – terminaLABS",
  description:
    "Photos from terminaLABS hackathons, meetups, and build sessions.",
};

export default function GalleryPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <h1>Gallery</h1>
          <p>
            Snapshots from our hackathons, meetups, and build sessions. The
            moments that make terminaLABS what it is.
          </p>
        </div>
      </section>
      <GalleryClient />
    </main>
  );
}
