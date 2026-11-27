// Single source of truth. Update versions and links here, not in pages.
const WIKI_BASE = "https://nsmbudxmodding.miraheze.org";

export const site = {
  url: "https://mario-site-tau.vercel.app",
  shortName: "NSMBU Deluxe Modding",
  modName: "Steam's New Super Mario Bros. Deluxe",
  description:
    "The community home for New Super Mario Bros. U Deluxe modding: Steam's New Super Mario Bros. Deluxe, the Yaz0moto level editor, the SweetDX custom-code toolchain, guides, and game research.",
  version: "vBeta0.50a",
  versionLabel: "Beta 0.50a",
  levelCount: 5,
  // Bump when the site content changes; used by the sitemap.
  updated: "2026-11-27",

  download: {
    url: "https://homeserer.sapsucker-gamut.ts.net/s/o2cyrG4p5rdYBEB/download",
    fileName: "Steam_New_Super_Mario_Bro_U_DX_Mod_5_Levels.zip",
    fileNote: "Mod files only. The base game is not included.",
  },

  discord: {
    name: "Steam's NSMBU DX Server",
    invite: "YVtNsKzYTg",
    url: "https://discord.gg/YVtNsKzYTg",
    post: "https://discord.com/channels/1513729113553375312/1516158203849740288/1516161888205934642",
    channels: [
      { name: "welcome-and-rules", hint: "Start here" },
      { name: "mod-support", hint: "Install help" },
      { name: "level-showcase", hint: "Share levels" },
      { name: "development", hint: "Dev updates" },
    ],
  },

  wiki: {
    status: "live" as "planned" | "live",
    base: WIKI_BASE,
    url: `${WIKI_BASE}/wiki/Main_Page`,
    guidelines: `${WIKI_BASE}/wiki/Community_Guidelines`,
    license: "CC BY-SA 4.0",
  },

  links: {
    source: "https://github.com/iminthebibleson/mario-site",
    sweetdx: "https://github.com/jabonchan/sweet-dx",
    yaz0moto: "https://github.com/Steammaker212/Yaz0moto",
    dashboard: "https://homeserer.sapsucker-gamut.ts.net",
  },

  releases: [
    {
      version: "vBeta0.50a",
      label: "Current build",
      notes: ["5 custom levels", "Playable on Switch hardware and emulators", "Beta build: expect unfinished content and bugs"],
    },
  ],

  roadmap: [
    { icon: "</>", title: "Custom code", body: "New behaviour and mechanics, compiled with SweetDX." },
    { icon: "▦", title: "Tilesets", body: "New tile art and terrain, edited in Yaz0moto." },
    { icon: "🌍", title: "World models", body: "Custom world map models." },
    { icon: "✦", title: "Levels", body: "More original courses beyond the current five." },
    { icon: "👾", title: "Sprites", body: "New and reworked enemies, objects, and actors." },
    { icon: "♪", title: "Music", body: "New tracks for levels and worlds." },
    { icon: "🎨", title: "Themes", body: "Fresh visual themes for worlds and stages." },
    { icon: "+", title: "And more", body: "Ideas from the team and the community." },
  ],
};

/** Jumps straight to a wiki page if it exists, otherwise shows search results. */
export const wikiLink = (title: string) =>
  `${WIKI_BASE}/wiki/Special:Search?search=${encodeURIComponent(title)}&go=Go`;

export type NavItem = { label: string; href: string; external?: boolean };

export const nav: NavItem[] = [
  { label: "The mod", href: "/mod" },
  { label: "Tools", href: "/tools" },
  { label: "Resources", href: "/resources" },
  { label: "Downloads", href: "/downloads" },
  { label: "Wiki", href: "/wiki" },
  { label: "Community", href: "/community" },
  // The dashboard is hosted separately from this site.
  { label: "Dashboard", href: site.links.dashboard, external: true },
];
