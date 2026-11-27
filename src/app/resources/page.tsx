import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Resources", description: "Guides, game research, and open development for NSMBU Deluxe modding." };

const tracks = [
  { badge: "Players", tone: "green", title: "Downloads & installation", body: `Get ${site.versionLabel} and follow the setup guide for Switch and emulators.`, href: "/downloads", status: "Available" },
  { badge: "Creators", tone: "", title: "Tool guides", body: "Getting-started help for Yaz0moto and SweetDX.", href: "/tools", status: "Growing" },
  { badge: "Developers", tone: "blue", title: "Open development", body: "Follow the mod and its tools in public repositories.", href: site.links.source, status: "Open source" },
];

const research = [
  { title: "Course files", body: "How Deluxe stages are stored and structured." },
  { title: "Archives & compression", body: "Yaz0-compressed archives and how tools read them." },
  { title: "Objects & sprites", body: "What the game’s actors do and how they’re configured." },
  { title: "Game code", body: "Reverse-engineering notes that power custom code." },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title={<>Learn together. <span className="gradient-text">Build together.</span></>}
        lead="Practical resources for players, creators, and curious developers, from first steps with the tools to deeper notes on how the game works."
        crumbs={[{ label: "Resources" }]}
      />

      <section className="section">
        <div className="container grid grid-3">
          {tracks.map((t, i) => {
            const external = t.href.startsWith("http");
            const inner = (
              <>
                <div className="chip-row"><span className={`badge ${t.tone}`}>{t.badge}</span><span className="card-num">{t.status}</span></div>
                <h2 className="h3" style={{ margin: "1rem 0 .5rem" }}>{t.title}</h2>
                <p className="muted">{t.body}</p>
              </>
            );
            return (
              <Reveal key={t.title} delay={i * 100}>
                {external ? (
                  <a href={t.href} target="_blank" rel="noopener noreferrer" className="card hover">{inner}</a>
                ) : (
                  <Link href={t.href} className="card hover">{inner}</Link>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Game research · Growing</span>
              <h2 className="h2">How the game works.</h2>
              <p className="lead">Community notes on game behaviour, tools, and reverse-engineering discoveries. Full write-ups live on the wiki.</p>
            </div>
          </Reveal>
          <div className="grid grid-4">
            {research.map((r, i) => (
              <Reveal key={r.title} delay={i * 80}>
                <div className="card hover"><span className="card-num">0{i + 1}</span><h3 className="h3" style={{ margin: ".5rem 0" }}>{r.title}</h3><p className="muted">{r.body}</p></div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="callout" style={{ marginTop: "2rem" }}>
              Have a discovery? Share it in #development on the Discord so it can be documented on the{" "}
              <a href={site.wiki.url} target="_blank" rel="noopener noreferrer" className="text-link">wiki ↗</a>.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
