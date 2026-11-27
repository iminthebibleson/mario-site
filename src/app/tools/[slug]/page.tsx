import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ToolVisual from "@/components/ToolVisual";
import { getTool, tools } from "@/lib/tools";
import { site, wikiLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = getTool((await params).slug);
  return tool ? { title: tool.name, description: tool.summary } : {};
}

export default async function ToolPage({ params }: Props) {
  const tool = getTool((await params).slug);
  if (!tool) notFound();
  const other = tools.find((t) => t.slug !== tool.slug);

  return (
    <>
      <PageHero
        eyebrow={`${tool.kind} · ${tool.license}`}
        title={tool.name}
        lead={tool.tagline}
        crumbs={[{ label: "Tools", href: "/tools" }, { label: tool.name }]}
      >
        <a href={tool.releases} {...ext} className="btn btn-primary">Download a release <span className="arrow">↓</span></a>
        <a href={tool.repo} {...ext} className="btn btn-yellow">Repository ↗</a>
        <a href={site.discord.url} {...ext} className="btn btn-ghost">Ask on Discord ↗</a>
      </PageHero>

      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <Reveal>
            <div className="stack" style={{ gap: "1.25rem" }}>
              <span className="eyebrow">Overview</span>
              {tool.about.map((p) => <p key={p} className="lead">{p}</p>)}
              <dl className="specs">
                {tool.facts.map((f) => (
                  <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
                ))}
              </dl>
            </div>
          </Reveal>
          <Reveal delay={120}><ToolVisual kind={tool.visual} /></Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal><div className="section-head"><span className="eyebrow">Features</span><h2 className="h2">What you can do</h2></div></Reveal>
          <div className="grid grid-4">
            {tool.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 80}>
                <div className="card hover">
                  <span className="card-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="h3" style={{ margin: ".5rem 0" }}>{f.title}</h3>
                  <p className="muted">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 920 }}>
          <Reveal><div className="section-head"><span className="eyebrow">Quick start</span><h2 className="h2">Up and running</h2></div></Reveal>
          <Reveal>
            <ol className="steps">
              {tool.quickstart.map((s) => (
                <li key={s.title}>
                  <strong>{s.title}</strong>
                  <p>{s.body}</p>
                  {s.code && <pre className="code">{s.code}</pre>}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {tool.requirements && (
        <section className="section section-alt">
          <div className="container">
            <Reveal>
              <div className="section-head">
                <span className="eyebrow">Requirements</span>
                <h2 className="h2">Put these in your PATH</h2>
              </div>
            </Reveal>
            <Reveal>
              <div className="table-wrap">
                <table className="req-table">
                  <thead><tr><th>Binary</th><th>Used for</th><th>Version</th><th>Where to get it</th></tr></thead>
                  <tbody>
                    {tool.requirements.map((r) => (
                      <tr key={r.name}><td><code>{r.name}</code></td><td>{r.use}</td><td>{r.version}</td><td>{r.notes}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {tool.reference && (
        <section className="section">
          <div className="container">
            <Reveal><div className="section-head"><span className="eyebrow">Reference</span><h2 className="h2">The details</h2></div></Reveal>
            <div className="grid grid-2">
              {tool.reference.map((r, i) => (
                <Reveal key={r.title} delay={(i % 2) * 100}>
                  <div className="card ref-card">
                    <h3 className="h3">{r.title}</h3>
                    <p className="muted">{r.body}</p>
                    <pre className="code">{r.code}</pre>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-alt">
        <div className="container split" style={{ alignItems: "start" }}>
          <Reveal>
            <div className="stack" style={{ gap: "1.25rem" }}>
              <span className="eyebrow">FAQ</span>
              <h2 className="h2">Questions</h2>
              <p className="callout">
                The README is the source of truth. Read it on{" "}
                <a href={tool.repo} {...ext} className="text-link">GitHub ↗</a>, or find community guides on the{" "}
                <a href={wikiLink(tool.name)} {...ext} className="text-link">wiki ↗</a>.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>{tool.faq.map((f) => <details key={f.q} className="faq"><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
          </Reveal>
        </div>
      </section>

      {other && (
        <section className="section">
          <div className="container">
            <Link href={`/tools/${other.slug}`} className="card hover next-card">
              <span className="card-num">Next tool</span>
              <span className="h2">{other.name} →</span>
              <span className="muted">{other.summary}</span>
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
