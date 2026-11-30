import fs from "fs";
import path from "path";
import Link from "next/link";
import Carousel from "@/components/Carousel";
import TeamMember from "@/components/TeamMember";
import {
  StatsShowcase,
  ScrollPhotoStrip,
} from "@/components/StatsAndScrollShowcase";

function getAssetImages(): string[] {
  const dir = path.join(process.cwd(), "public", "assets");
  if (!fs.existsSync(dir)) return [];
  const exts = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
  return fs
    .readdirSync(dir)
    .filter((f) => exts.has(path.extname(f).toLowerCase()))
    .sort()
    .map((f) => `/assets/${encodeURIComponent(f)}`);
}

const TEAM = [
  {
    name: "Miraj Rahaman",
    initials: "MR",
    imgSrc: "/6pics/miraj-rahaman.jpg",
    role: "Founder",
    linkedin: "https://www.linkedin.com/in/miraj-rahaman-6a4a03444/",
  },
  {
    name: "Numan Hameed Ansari",
    initials: "NA",
    imgSrc: "/6pics/numan-hameed-ansari.jpg",
    role: "Co-founder",
    linkedin: "https://www.linkedin.com/in/numan-hameed-ansari-04489819b/",
  },
  {
    name: "Abhinaba Mandal",
    initials: "AM",
    imgSrc: "/6pics/abhinaba-mandal.jpg",
  },
  {
    name: "Afifa Farzeen",
    initials: "AF",
    imgSrc: "/6pics/afifa-farzeen.jpg",
    linkedin: "https://www.linkedin.com/in/afifa-farzeen-5237a3427/",
  },
  {
    name: "Moulina Nandi",
    initials: "MN",
    imgSrc: "/6pics/moulina-nandi.jpg",
    linkedin: "https://www.linkedin.com/in/moulina-nandi-0ba757443/",
  },
  {
    name: "Parnomi Roy Choudhury",
    initials: "PR",
    imgSrc: "/6pics/parnomi-roy-choudhury.jpg",
  },
  {
    name: "Parth Chatterjee",
    initials: "PC",
    imgSrc: "/6pics/partha-sarathi-sarkar.jpg",
  },
  {
    name: "Shivam Mishra",
    initials: "SM",
    imgSrc: "/6pics/shivam-mishra.jpg",
  },
  {
    name: "Monu Kumar",
    initials: "MK",
    imgSrc: "/6pics/monu-kumar.jpg",
  },
  {
    name: "Gaurav Kumar",
    initials: "GK",
    imgSrc: "/6pics/gaurav-kumar.jpg",
  },
];

export default function HomePage() {
  return (
    <main id="top">
      <section className="hero">
        <div className="wrap">
          <h1>
            Train for hackathons. <span>Go win them.</span>
          </h1>
          <p>
            terminaLABS teaches you the tech, helps you find teammates, and gets
            your team ready to compete. It costs nothing, and the idea is always
            yours.
          </p>
          <a
            className="btn"
            href="https://docs.google.com/forms/d/e/1FAIpQLSczGqU0_Ubr8eA2FXg9FSTnnynZf6ieh0U82Xf_xWkd49esuQ/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join terminaLABS
          </a>

          <div className="prompt" aria-hidden="true">
            <div className="line">
              <span className="c">$</span> learn --stack your-team-needs
            </div>
            <div className="line">
              <span className="c">$</span> team --find teammate
            </div>
            <div className="line">
              <span className="c">$</span> hackathon --enter
            </div>
            <div className="line">
              <span className="c">&gt;</span>{" "}
              <span className="w">goal: first place</span>
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>How it works</h2>
          <ol className="steps">
            <li>
              <h3>Train</h3>
              <p>
                We teach you the tech you need to build fast and ship a working
                project under pressure.
              </p>
            </li>
            <li>
              <h3>Team up</h3>
              <p>
                Ask anyone in terminaLABS to be your teammate, then form your own
                group.
              </p>
            </li>
            <li>
              <h3>Compete</h3>
              <p>
                Your team enters hackathons with its own idea and its own plan to
                win.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>Can’t find skilled teammates for your next hackathon?</h2>
          <div className="features">
            <div className="feature-box">
              <h3>A community ready to build with you</h3>
              <p>
                You have a strong project idea, but finding reliable, skilled
                partners shouldn&apos;t hold you back. terminaLABS connects you
                with an active community of motivated developers and designers
                who are eager to team up, contribute to your vision, and build
                under pressure.
              </p>
            </div>
            <div className="feature-box dark">
              <h3>Lock your project idea securely on GitHub</h3>
              <p>
                Never worry about anyone stealing your concept. You can securely
                lock your project idea in a private GitHub repository that only
                you and your approved teammates can see. Your intellectual
                property stays 100% confidential and 100% yours.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap split">
          <div>
            <h2>An incubator with no money involved</h2>
            <p>
              There are no fees and no equity. We teach the tech. Every team owns
              its idea from start to finish.
            </p>
          </div>
          <ul className="rules">
            <li>Free to join and free to learn.</li>
            <li>Your team brings the idea. We never take it.</li>
            <li>Need a teammate for the next hackathon? Ask someone here.</li>
            <li>We train small groups so everyone gets real attention.</li>
          </ul>
        </div>
      </section>

      <section className="block win">
        <div className="wrap">
          <h2>We don’t go to participate. We go to win and learn.</h2>
          <p>
            Showing up is the easy part. We train, plan, and build to win, and we
            want teammates who feel the same.
          </p>
        </div>
      </section>

      <section className="block" id="milestones">
        <div className="wrap">
          <StatsShowcase />
          <ScrollPhotoStrip images={getAssetImages()} />
        </div>
      </section>

      <section className="highlights">
        <div className="wrap">
          <h2>From our hackathons</h2>
          <p className="sub">
            Highlights from every event we&apos;ve competed in.{" "}
            <Link href="/gallery" style={{ color: "var(--blue)" }}>
              See all photos →
            </Link>
          </p>
          <Carousel />
        </div>
      </section>

      <section className="block" id="team">
        <div className="wrap">
          <h2>The people of terminaLABS</h2>
          <ul className="people-grid">
            {TEAM.map((m) => (
              <TeamMember key={m.name} {...m} />
            ))}
            <li className="member more-item">
              <div className="avatar-wrap">
                <div className="avatar more">+</div>
              </div>
              <div className="member-info">
                <span className="role">
                  and many more builders training to win.
                </span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="join" id="join">
        <div className="wrap">
          <h2>Ready to build a winning team?</h2>
          <p>
            Tell us what you want to build and what you want to learn. We’ll help
            you get ready for your next hackathon.
          </p>
          <a
            className="btn gold"
            href="https://docs.google.com/forms/d/e/1FAIpQLSczGqU0_Ubr8eA2FXg9FSTnnynZf6ieh0U82Xf_xWkd49esuQ/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join terminaLABS
          </a>
        </div>
      </section>
    </main>
  );
}
