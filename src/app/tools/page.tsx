import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ToolVisual from "@/components/ToolVisual";
import { tools } from "@/lib/tools";

export const metadata: Metadata = { title: "Tools", description: "Yaz0moto and SweetDX: open-source creator tools for NSMBU Deluxe." };

export default function ToolsPage() {
  return (
    <>
      <PageHero
        eyebrow="The toolkit"
        title={<>Made to make <span className="gradient-text">more possible.</span></>}
        lead="Tools unlock new ways to create. Each one is maintained in its own open-source repository. Check its documentation for setup and requirements."
        crumbs={[{ label: "Tools" }]}
      />

      <section className="section">
        <div className="container stack" style={{ gap: "2rem" }}>
          {tools.map((tool, i) => (
            <Reveal key={tool.slug}>
              <article className="card tool-row">
                <div className="stack" style={{ gap: "1rem" }}>
                  <div className="chip-row"><span className="badge">{tool.kind}</span><span className="card-num">0{i + 1}</span></div>
                  <h2 className="h2">{tool.name}</h2>
                  <p className="lead">{tool.summary}</p>
                  <ul className="check-list">{tool.features.slice(0, 3).map((f) => <li key={f.title}>{f.title}</li>)}</ul>
                  <div className="btn-row">
                    <Link href={`/tools/${tool.slug}`} className="btn btn-yellow">Learn more <span className="arrow">→</span></Link>
                    <a href={tool.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Repository ↗</a>
                  </div>
                </div>
                <ToolVisual kind={tool.visual} />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal><div className="section-head center"><span className="eyebrow">How they fit together</span><h2 className="h2">From idea to release.</h2></div></Reveal>
          <ol className="steps steps-grid">
            <li><strong>Design in Yaz0moto</strong><p>Shape the course section by section.</p></li>
            <li><strong>Extend with SweetDX</strong><p>Compile custom code for new behaviour.</p></li>
            <li><strong>Test everywhere</strong><p>Play on Switch hardware and emulators.</p></li>
            <li><strong>Share on Discord</strong><p>Showcase it and gather feedback.</p></li>
          </ol>
        </div>
      </section>
    </>
  );
}
