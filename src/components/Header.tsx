"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="container header-inner">
        <Link href="/" className="brand" onClick={close}>
          <Image src="/logo.png" alt="" width={52} height={52} className="brand-mark" />
          <span className="brand-text">
            <small>Community project</small>
            NSMBU Deluxe Modding
          </span>
        </Link>

        <nav id="site-nav" className="nav" aria-label="Main">
          {nav.map((item) =>
            item.external ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link"
                onClick={close}
              >
                {item.label} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <Link key={item.href} href={item.href} className="nav-link" onClick={close}>
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="header-actions">
          <Link href="/downloads" className="btn btn-primary btn-sm" onClick={close}>
            Get the mod <span className="arrow">↓</span>
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
