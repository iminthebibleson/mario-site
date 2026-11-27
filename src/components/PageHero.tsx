import Link from "next/link";
import type { ReactNode } from "react";

type Crumb = { label: string; href?: string };

export default function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-bg" aria-hidden="true" />
      <div className="container page-hero-inner">
        {crumbs && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label}>
                {" / "}
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="display page-title">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children && <div className="btn-row">{children}</div>}
      </div>
    </section>
  );
}
