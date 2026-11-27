import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import DiscordCard from "@/components/DiscordCard";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Community", description: `Join ${site.discord.name}: mod support, level showcases, and dev updates.` };

export default function CommunityPage() {
  return (
    <>
      <PageHero
        eyebrow="Your next co-op lobby"
        title={<>Make it a <span className="gradient-text">community project.</span></>}
        lead="Meet the people building for Deluxe. Get install help, share your levels, and follow new mod and tool releases."
        crumbs={[{ label: "Community" }]}
      >
        <a href={site.discord.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Join the Discord ↗</a>
      </PageHero>

      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <Reveal><DiscordCard /></Reveal>
          <Reveal delay={120}>
            <div className="stack" style={{ gap: "1.5rem" }}>
              <div className="card">
                <h2 className="h3">Getting help fast</h2>
                <p className="muted" style={{ margin: ".5rem 0 1rem" }}>When posting in #mod-support, include:</p>
                <ul className="check-list">
                  <li>Mod version (e.g. {site.version})</li>
                  <li>Switch (Atmosphère version) or emulator name and version</li>
                  <li>What you expected vs. what happened</li>
                  <li>Screenshots or crash logs if you have them</li>
                </ul>
              </div>
              <div className="card">
                <h2 className="h3">Sharing a level</h2>
                <ul className="check-list" style={{ marginTop: "1rem" }}>
                  <li>Post a screenshot or short clip in #level-showcase</li>
                  <li>Mention the tools you used</li>
                  <li>Ask for the feedback you want</li>
                </ul>
              </div>
              <p className="callout">Read #welcome-and-rules first. Be kind, credit other creators, and never share game files.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
