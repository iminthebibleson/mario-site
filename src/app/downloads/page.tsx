import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CopyButton from "@/components/CopyButton";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Downloads & installation",
  description: `Download ${site.modName} ${site.version} and install it on Atmosphère, Ryujinx, or Yuzu.`,
};

const TITLE_ID = "0100EA80032EA000";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        eyebrow={`${site.versionLabel} · Beta build`}
        title={<>Get <span className="gradient-text">{site.versionLabel}</span></>}
        lead="Download the current beta build of Steam's New Super Mario Bros. Deluxe, then follow the setup steps for your modded Switch or compatible emulator."
        crumbs={[{ label: "Downloads" }]}
      >
        <a href={site.download.url} {...ext} className="btn btn-primary">Download {site.version} <span className="arrow">↓</span></a>
        <a href={site.discord.url} {...ext} className="btn btn-ghost">Join the Discord ↗</a>
      </PageHero>

      <section className="section">
        <div className="container stack" style={{ gap: "2rem" }}>
          <Reveal>
            <div className="card release">
              <span className="release-icon" aria-hidden="true">↓</span>
              <div className="stack" style={{ gap: ".4rem" }}>
                <div className="chip-row"><strong className="h3">{site.modName}</strong><span className="badge green">Latest</span></div>
                <p className="muted">{site.download.fileName}</p>
                <p className="muted">{site.version} · {site.levelCount} levels · {site.download.fileNote}</p>
              </div>
              <a href={site.download.url} {...ext} className="btn btn-primary">Download {site.version} <span className="arrow">↓</span></a>
            </div>
          </Reveal>

          <Reveal>
            <dl className="specs">
              <div><dt>Game</dt><dd>New Super Mario Bros. U Deluxe (your own legal copy)</dd></div>
              <div><dt>Title ID</dt><dd><CopyButton value={TITLE_ID} /></dd></div>
              <div><dt>Platforms</dt><dd>Modded Switch (Atmosphère) or Ryujinx / Yuzu-compatible builds</dd></div>
              <div><dt>Build</dt><dd>{site.version} · 5 levels · expect unfinished content and bugs</dd></div>
              <div><dt>Help</dt><dd>#mod-support on Discord</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section id="install" className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Installation</span>
              <h2 className="h2">Pick your setup.</h2>
              <p className="lead">
                The mod uses LayeredFS. Keep the folder structure intact when you extract the ZIP, and check that the
                game title ID matches before launching.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-2">
            <Reveal>
              <div className="card">
                <span className="badge red">Modded Nintendo Switch</span>
                <h3 className="h3" style={{ margin: "1rem 0" }}>Atmosphère</h3>
                <ol className="steps">
                  <li>
                    <strong>Check the ZIP contents</strong>
                    <p>
                      Open the ZIP and find <code>romfs</code> and/or <code>exefs</code>. They may be inside an{" "}
                      <code>atmosphere</code> or <code>contents</code> folder.
                    </p>
                  </li>
                  <li>
                    <strong>Copy the mod to your SD card</strong>
                    <p>
                      Copy a bundled <code>atmosphere</code> folder to the SD-card root and merge it with the existing
                      folder. For a top-level <code>contents</code> folder, merge it into{" "}
                      <code>sd:/atmosphere/contents/</code>.
                    </p>
                    <p>For loose <code>romfs</code>/<code>exefs</code> folders, create this title folder and place them directly inside:</p>
                    <pre className="code">sd:/atmosphere/contents/{TITLE_ID}/</pre>
                    <p>The finished folder should contain <code>romfs</code>, <code>exefs</code>, or both, not another nested copy of the mod folder.</p>
                  </li>
                  <li>
                    <strong>Launch the game</strong>
                    <p>
                      Safely eject the SD card, boot into Atmosphère, and launch New Super Mario Bros. U Deluxe.
                      LayeredFS loads the mod automatically.
                    </p>
                  </li>
                </ol>
                <p className="callout" style={{ marginTop: "1rem" }}>Tip: hold L while launching the game to temporarily disable LayeredFS mods.</p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="card">
                <span className="badge blue">Emulator</span>
                <h3 className="h3" style={{ margin: "1rem 0" }}>Ryujinx or Yuzu</h3>
                <ol className="steps">
                  <li>
                    <strong>Ryujinx</strong>
                    <p>Right-click the game, choose <em>Open Mods Directory</em>, then copy the mod folders into:</p>
                    <pre className="code">.../mods/contents/{TITLE_ID}/romfs/</pre>
                    <p>Put <code>exefs</code> beside <code>romfs</code> when it is included.</p>
                  </li>
                  <li>
                    <strong>Yuzu</strong>
                    <p>Right-click the game, choose <em>Open Mod Data Location</em>, create a mod folder, and place the mod folders inside.</p>
                    <pre className="code">.../load/{TITLE_ID}/MyMod/romfs/</pre>
                  </li>
                </ol>
                <p className="callout" style={{ marginTop: "1rem" }}>
                  Folder check: keep <code>romfs</code> and <code>exefs</code> at the paths above. Menu names may vary by build.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">For creators</span>
              <h2 className="h2">Creator tools</h2>
              <p className="lead">Want to build your own content? Both tools ship ready-made builds on GitHub.</p>
            </div>
          </Reveal>
          <div className="grid grid-2">
            {tools.map((t, i) => (
              <Reveal key={t.slug} delay={i * 100}>
                <div className="card release">
                  <span className="release-icon" aria-hidden="true">{t.visual === "level" ? "▦" : "</>"}</span>
                  <div className="stack" style={{ gap: ".3rem" }}>
                    <div className="chip-row"><strong className="h3">{t.name}</strong><span className="badge">{t.kind}</span></div>
                    <p className="muted">{t.facts[0].label}: {t.facts[0].value}</p>
                    <Link href={`/tools/${t.slug}`} className="text-link">Setup guide →</Link>
                  </div>
                  <a href={t.releases} {...ext} className="btn btn-sm">Releases ↗</a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split" style={{ alignItems: "start" }}>
          <Reveal>
            <div className="stack" style={{ gap: "1.25rem" }}>
              <span className="eyebrow">Troubleshooting</span>
              <h2 className="h2">Something not working?</h2>
              <p className="lead">Check these first, then ask in #mod-support with your platform, emulator version, and mod version.</p>
              <div className="btn-row">
                <a href={site.discord.url} {...ext} className="btn btn-primary">Get help on Discord ↗</a>
                <a href={site.discord.post} {...ext} className="btn btn-ghost">Project post ↗</a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <details className="faq"><summary>The mod doesn’t load</summary><p>Double-check the folder path and title ID, and make sure the folder structure isn’t nested twice (for example romfs/romfs).</p></details>
              <details className="faq"><summary>The game crashes on boot</summary><p>Remove other mods for the same game, then try again. Hold L while launching to bypass LayeredFS and confirm the base game still runs.</p></details>
              <details className="faq"><summary>Where do I get the game?</summary><p>Use your own legally obtained copy. This site does not host or link to game files.</p></details>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
