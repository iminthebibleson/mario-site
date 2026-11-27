import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import DiscordCard from "@/components/DiscordCard";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";

export const metadata: Metadata = { title: "The mod", description: `${site.modName}: the community's flagship NSMBU Deluxe mod.` };

const pillars = [
  { icon: "✦", title: "Custom levels", body: "New courses built by the community and refined through playtesting." },
  { icon: "💡", title: "Original ideas", body: "Fresh concepts that push what Deluxe stages can be." },
  { icon: "🧪", title: "Careful testing", body: "Tested on Switch hardware and emulators before release." },
  { icon: "🛠", title: "Creator tools", body: "Built alongside Yaz0moto and SweetDX, so the tools grow too." },
];

export default function ModPage() {
  return (
    <>
      <PageHero
        eyebrow="Flagship project · In active development"
        title={<>Steam’s New Super Mario Bros. <span className="gradient-text">Deluxe</span></>}
        lead="A new chapter for Deluxe. Our mod is growing alongside the community. Follow along as we build new content, test ideas, and expand what creators can do with the game."
        crumbs={[{ label: "The mod" }]}
      >
        <Link href="/downloads" className="btn btn-primary">Download {site.version} <span className="arrow">↓</span></Link>
        <a href={site.discord.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Follow development ↗</a>
      </PageHero>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="stats">
              <div className="stat"><strong>{site.version}</strong><span>Current build</span></div>
              <div className="stat"><strong>{site.levelCount}</strong><span>Levels</span></div>
              <div className="stat"><strong>Switch</strong><span>Hardware supported</span></div>
              <div className="stat"><strong>Emulators</strong><span>Supported</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal><div className="section-head"><span className="eyebrow">What it is</span><h2 className="h2">Built by the community, for the community.</h2></div></Reveal>
          <div className="grid grid-4">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <div className="card hover"><span className="icon-tile">{p.icon}</span><h3 className="h3">{p.title}</h3><p className="muted">{p.body}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Roadmap</span>
              <h2 className="h2">On the roadmap.</h2>
              <p className="lead">What the team is building toward next. Follow #development on the Discord for progress.</p>
            </div>
          </Reveal>
          <div className="grid grid-4">
            {site.roadmap.map((r, i) => (
              <Reveal key={r.title} delay={(i % 4) * 80}>
                <div className="card hover roadmap-card">
                  <span className="icon-tile">{r.icon}</span>
                  <h3 className="h3">{r.title}</h3>
                  <p className="muted">{r.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <Reveal>
            <div className="stack" style={{ gap: "1.5rem" }}>
              <span className="eyebrow">Release history</span>
              <h2 className="h2">Builds</h2>
              <ol className="timeline">
                {site.releases.map((r) => (
                  <li key={r.version}>
                    <div className="chip-row"><strong>{r.version}</strong><span className="badge green">{r.label}</span></div>
                    <ul className="check-list" style={{ marginTop: ".75rem" }}>{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="stack" style={{ gap: "1.5rem" }}>
              <span className="eyebrow">Built with</span>
              <h2 className="h2">Our own tools</h2>
              {tools.map((t) => (
                <Link key={t.slug} href={`/tools/${t.slug}`} className="card hover next-card">
                  <span className="badge" style={{ justifySelf: "start" }}>{t.kind}</span>
                  <span className="h3">{t.name} →</span>
                  <span className="muted">{t.summary}</span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <Reveal>
            <div className="stack" style={{ gap: "1.25rem" }}>
              <span className="eyebrow">Play &amp; give feedback</span>
              <h2 className="h2">Found a bug? Beat a level?</h2>
              <p className="lead">Tell us in the Discord. Player feedback shapes every build.</p>
            </div>
          </Reveal>
          <Reveal delay={120}><DiscordCard /></Reveal>
        </div>
      </section>
    </>
  );
}
