// app/(site)/projects/page.tsx
import Image from "next/image";
import { TransitionLink } from "@/components/transitions/transition-link";
import { projects } from "@/data/projects";

export default function ProjectsIndexPage() {
  return (
    <div className="site-frame">
      <section className="page-intro">
        <span className="section-label">Projects</span>
        <h1>Selected work shaped through editorial systems and monochrome restraint.</h1>
        <p>
          A flexible archive page that can later become filterable by category, client type, or year.
        </p>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "1rem",
          paddingBottom: "4rem",
        }}
      >
        {projects.map((project) => (
          <TransitionLink
            href={`/projects/${project.slug}`}
            key={project.slug}
            style={{ display: "grid", gap: "0.75rem", paddingBottom: "1.5rem" }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "4 / 5",
                overflow: "hidden",
                background: "#f4f4f4",
              }}
            >
              <Image
                src={project.poster}
                alt={project.title}
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{ objectFit: "cover", filter: "grayscale(100%)" }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "1rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                fontSize: "0.72rem",
              }}
            >
              <span>{project.title}</span>
              <span style={{ color: "rgba(0,0,0,.52)" }}>{project.category}</span>
            </div>
          </TransitionLink>
        ))}
      </section>
    </div>
  );
}