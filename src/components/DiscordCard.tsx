import CopyButton from "./CopyButton";
import { site } from "@/lib/site";

export default function DiscordCard() {
  return (
    <div className="discord-card">
      <div className="discord-top">
        <div>
          <span className="discord-kicker">Steam’s community</span>
          <strong>{site.discord.name}</strong>
        </div>
        <span className="live"><span className="dot" /> Live</span>
      </div>
      <ul className="channels">
        {site.discord.channels.map((c) => (
          <li key={c.name}>
            <span className="hash">#</span>
            {c.name}
            <span className="channel-meta">{c.hint}</span>
          </li>
        ))}
      </ul>
      <div className="discord-actions">
        <a href={site.discord.url} target="_blank" rel="noopener noreferrer" className="btn btn-discord">
          Join the Discord <span className="arrow">↗</span>
        </a>
        <CopyButton value={site.discord.invite} />
      </div>
    </div>
  );
}
