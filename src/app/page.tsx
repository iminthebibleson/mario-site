import Link from "next/link";
import HeroConsole from "@/components/HeroConsole";
import Reveal from "@/components/Reveal";
import CopyButton from "@/components/CopyButton";
import DiscordCard from "@/components/DiscordCard";
import ToolVisual from "@/components/ToolVisual";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";

const work = ["Custom levels", "Mod development", "Creation tools", "Game research"];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="float float-q" style={{ top: "12%", left: "4%" }}>?</span>
          <span className="float float-coin" style={{ top: "70%", left: "8%", animationDelay: "-2s, 0s" }} />
          <span className="float float-star" style={{ top: "20%", left: "46%", animationDelay: "-4s" }}>✦</span>
          <span className="float float-q" style={{ bottom: "8%", right: "4%", animationDelay: "-3s" }}>?</span>
        </div>

        <div className="container hero-grid">
          <div className="hero-copy">
            <Link href="/mod" className="pill">
              <span className="dot" /> {site.version} · {site.levelCount} levels — out now →
            </Link>
            <h1 className="display">
              Make room for <span className="gradient-text">what’s next.</span>
            </h1>
            <p className="lead">
              A fan-built home for <strong>New Super Mario Bros. U Deluxe</strong> modding. We’re building new
              experiences and sharing the tools, resources, and discoveries that help the whole community create.
            </p>
            <div className="btn-row">
              <Link href="/downloads" className="btn btn-primary">Download {site.version} <span className="arrow">↓</span></Link>
              <Link href="/tools" className="btn btn-ghost">Explore the tools <span className="arrow">→</span></Link>
            </div>
            <div className="hero-meta">
              <span>Join our Discord</span>
              <CopyButton value={site.discord.invite} />
              <span className="sep">•</span>
              <span>SweetDX tested on Switch hardware and emulators</span>
            </div>
          </div>
          <HeroConsole />
        </div>
      </section>

      <div className="marquee" aria-label="What we work on">
        <div className="marquee-track">
          {[...work, ...work, ...work, ...work].map((w, i) => (
            <span key={i} className="marquee-item" aria-hidden={i >= work.length}>{w}</span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="stats">
              <div className="stat"><strong>{site.version}</strong><span>Current build</span></div>
              <div className="stat"><strong>{site.levelCount}</strong><span>Custom levels</span></div>
              <div className="stat"><strong>{tools.length}</strong><span>Open-source tools</span></div>
              <div className="stat"><strong>Switch + Emu</strong><span>Supported platforms</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container split">
          <Reveal>
            <div className="stack" style={{ gap: "1.4rem" }}>
              <span className="eyebrow">01 — The flagship mod</span>
              <h2 className="h2">Built for the next great adventure.</h2>
              <p className="lead">
                {site.modName} is a community project exploring what we can build with original ideas, careful
                testing, and creator tools. Follow its development as we build new content and expand what creators can do.
              </p>
              <div className="chip-row">
                <span className="badge red">Flagship project</span>
                <span className="badge green">In active development</span>
              </div>
              <div className="btn-row">
                <Link href="/mod" className="btn btn-yellow">About the mod <span className="arrow">→</span></Link>
                <Link href="/downloads" className="btn btn-ghost">Install guide</Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="cartridge-wrap">
              <div className="cartridge">
                <div className="cartridge-label">
                  <small>Community mod · {site.version}</small>
                  <span className="cartridge-title">Steam’s New Super Mario Bros. Deluxe</span>
                  <small>{site.levelCount} levels · Switch + emulators</small>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">02 — The toolkit</span>
              <h2 className="h2">Made to make more possible.</h2>
              <p className="lead">Build custom stages with Yaz0moto, then explore custom-code development with SweetDX.</p>
            </div>
          </Reveal>
          <div className="grid grid-2">
            {tools.map((tool, i) => (
              <Reveal key={tool.slug} delay={i * 120}>
                <article className="card hover tool-card">
                  <div className="tool-card-head">
                    <span className="badge">{tool.kind}</span>
                    <span className="card-num">0{i + 1}</span>
                  </div>
                  <ToolVisual kind={tool.visual} />
                  <h3 className="h3">{tool.name}</h3>
                  <p className="muted">{tool.summary}</p>
                  <Link href={`/tools/${tool.slug}`} className="btn btn-sm">See how it works <span className="arrow">→</span></Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head center">
              <span className="eyebrow">03 — Get started</span>
              <h2 className="h2">Playing in three steps.</h2>
            </div>
          </Reveal>
          <div className="grid grid-3">
            {[
              { icon: "↓", title: "Download", body: `Grab ${site.versionLabel} from the downloads page.`, href: "/downloads" },
              { icon: "⚙", title: "Install", body: "Follow the guide for Switch or your emulator.", href: "/downloads#install" },
              { icon: "✦", title: "Share", body: "Get help, post levels, and follow updates on Discord.", href: "/community" },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <Link href={s.href} className="card hover step-card">
                  <span className="icon-tile">{s.icon}</span>
                  <span className="card-num">Step {i + 1}</span>
                  <h3 className="h3">{s.title}</h3>
                  <p className="muted">{s.body}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <Reveal>
            <div className="stack" style={{ gap: "1.4rem" }}>
              <span className="eyebrow">04 — Your next co-op lobby</span>
              <h2 className="h2">Make it a community project.</h2>
              <p className="lead">Meet the people building for Deluxe. Get install help, share your levels, and follow new mod and tool releases.</p>
              <ul className="check-list">
                <li>Mod support when an install goes sideways</li>
                <li>Level showcases and feedback</li>
                <li>Dev updates for the mod, Yaz0moto, and SweetDX</li>
              </ul>
              <Link href="/community" className="btn btn-ghost" style={{ justifySelf: "start" }}>Community guide <span className="arrow">→</span></Link>
            </div>
          </Reveal>
          <Reveal delay={150}><DiscordCard /></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="cta">
              <span className="eyebrow">05 — The community wiki</span>
              <h2 className="h2">
                {site.wiki.status === "live" ? "The wiki is live. Build knowledge together." : "A wiki is on the way."}
              </h2>
              <p className="lead">Community guides for Yaz0moto and SweetDX, getting-started help, project history, and game research — all in one searchable home.</p>
              <div className="chip-row">
                {["Yaz0moto guides", "SweetDX setup", "Level design", "Research notes"].map((t) => <span key={t} className="pill">{t}</span>)}
              </div>
              <Link href="/wiki" className="btn btn-primary">
                {site.wiki.status === "live" ? "Visit the wiki" : "See wiki plans"} <span className="arrow">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
