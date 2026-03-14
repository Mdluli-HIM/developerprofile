// app/(site)/about/page.tsx
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="site-frame">
      <section className="page-intro">
        <span className="section-label">About</span>
        <h1>Designer and developer building portfolios with tension, clarity, and pace.</h1>
        <p>
          The direction is intentionally stripped back: white space, typographic confidence, cinematic imagery, and
          motion that only appears when it helps the work land harder.
        </p>
      </section>

      <section className="border-grid" style={{ padding: "2rem 0 4rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "1rem" }}>
          <div className="metric">
            <span>Focus</span>
            <span>Design agencies, photography portfolios, premium interactive systems</span>
          </div>
          <div className="metric">
            <span>Toolkit</span>
            <span>Next.js, GSAP, Three.js, systems thinking, editorial composition</span>
          </div>
          <div className="metric">
            <span>Contact</span>
            <span>
              <Link href="mailto:hello@cathydolle.com" className="text-link">
                hello@cathydolle.com
              </Link>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}