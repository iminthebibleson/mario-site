import Link from "next/link";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true">?</span>
              <span className="brand-text"><small>Community project</small>NSMBU Deluxe Modding</span>
            </Link>
            <p className="muted" style={{ marginTop: "1rem", maxWidth: "34ch" }}>
              An independent community project for creators and fans. Built by the community.
            </p>
          </div>
          <div className="footer-col">
            <h3>Project</h3>
            <ul>
              <li><Link href="/mod">The mod</Link></li>
              <li><Link href="/downloads">Downloads</Link></li>
              <li><Link href="/wiki">Wiki</Link></li>
              <li><Link href="/resources">Resources</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Tools</h3>
            <ul>
              <li><Link href="/tools">All tools</Link></li>
              {tools.map((t) => (
                <li key={t.slug}><Link href={`/tools/${t.slug}`}>{t.name}</Link></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h3>Community</h3>
            <ul>
              <li><a href={site.discord.url} target="_blank" rel="noopener noreferrer">Discord ↗</a></li>
              <li><Link href="/community">Community guide</Link></li>
              <li><a href={site.links.source} target="_blank" rel="noopener noreferrer">Website source ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="notice">
            This is an unofficial fan community and is not affiliated with Nintendo. New Super Mario Bros. U Deluxe and
            related characters and assets belong to their respective owners. The website does not host the base game.
            Use your own legally obtained game copy where applicable.
          </p>
          <p>Invite code <code>{site.discord.invite}</code></p>
        </div>
      </div>
    </footer>
  );
}
