import Link from "next/link";

export default function NotFound() {
  return (
    <section className="nf container">
      <div>
        <div className="nf-pipe" aria-hidden="true" />
        <span className="eyebrow">404</span>
        <h1 className="h2" style={{ margin: "1rem 0" }}>This pipe leads nowhere.</h1>
        <p className="lead" style={{ margin: "0 auto 2rem" }}>The page you’re looking for doesn’t exist or has moved.</p>
        <Link href="/" className="btn btn-primary">Warp home</Link>
      </div>
    </section>
  );
}
