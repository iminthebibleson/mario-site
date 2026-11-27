import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site, wikiLink } from "@/lib/site";

export const metadata: Metadata = { title: "Wiki", description: "The NSMBU Deluxe community wiki on Miraheze: guides, tools, and game research." };

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const sections = [
  { tag: "Start here", title: "Getting started", page: "Getting started", body: "An orientation to the tools, project resources, and responsible modding practices." },
  { tag: "Creation tools", title: "Yaz0moto", page: "Yaz0moto", body: "Guides for the community level editor." },
  { tag: "Creation tools", title: "SweetDX", page: "SweetDX", body: "Setup and usage notes for the custom-code toolchain." },
  { tag: "Project", title: "The flagship mod", page: site.modName, body: "The project, its release notes, and where to find official updates." },
  { tag: "Learn together", title: "Level design", page: "Level design", body: "Creator knowledge on building great Deluxe courses." },
  { tag: "Learn together", title: "Game research", page: "Game research", body: "Sourced observations on how the game works." },
];

export default function WikiPage() {
  return (
    <>
      <PageHero
        eyebrow="Community knowledge base"
        title={<>The wiki is <span className="gradient-text">live.</span></>}
        lead="A community-maintained guide to modding New Super Mario Bros. U Deluxe, its creator tools, and Steam's New Super Mario Bros. Deluxe, all in one searchable home."
        crumbs={[{ label: "Wiki" }]}
      >
        <a href={site.wiki.url} {...ext} className="btn btn-primary">Visit the wiki ↗</a>
        <a href={site.wiki.guidelines} {...ext} className="btn btn-ghost">Community Guidelines ↗</a>
      </PageHero>

      <section className="section">
        <div className="container">
          <Reveal><div className="section-head"><span className="eyebrow">Browse</span><h2 className="h2">What you’ll find</h2></div></Reveal>
          <div className="grid grid-3">
            {sections.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 80}>
                <a href={wikiLink(s.page)} {...ext} className="card hover">
                  <span className="card-num">{s.tag}</span>
                  <h3 className="h3" style={{ margin: ".5rem 0" }}>{s.title} ↗</h3>
                  <p className="muted">{s.body}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <Reveal>
            <div className="stack" style={{ gap: "1.25rem" }}>
              <span className="eyebrow">Contribute</span>
              <h2 className="h2">Share what you know.</h2>
              <p className="lead">Anyone can help document tools, research, and level design. Create an account on the wiki and read the Community Guidelines first.</p>
              <div className="btn-row">
                <a href={site.wiki.url} {...ext} className="btn btn-yellow">Start editing ↗</a>
                <a href={site.discord.url} {...ext} className="btn btn-ghost">Discuss on Discord ↗</a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <ul className="check-list card">
              <li>Cite sources for research and observations</li>
              <li>Link to upstream docs for Yaz0moto and SweetDX</li>
              <li>Never upload Nintendo-owned game files</li>
              <li>Content is licensed {site.wiki.license} unless noted</li>
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
