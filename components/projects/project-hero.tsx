// components/projects/project-hero.tsx
import Image from "next/image";
import { Project } from "@/data/projects";
import { TransitionLink } from "@/components/transitions/transition-link";
import styles from "./project-hero.module.css";

export function ProjectHero({ project }: { project: Project }) {
  return (
    <section className={styles.hero}>
      <div className="site-frame">
        <div className={styles.metaGrid}>
          <div>
            <span className="section-label">{project.title}</span>
            <p className={styles.synopsis}>{project.synopsis}</p>
          </div>

          <div className={styles.metrics}>
            <div className="metric">
              <span>Roles</span>
              <span>{project.roles.join(" / ")}</span>
            </div>

            <div className="metric">
              <span>Category</span>
              <span>{project.category}</span>
            </div>

            <div className="metric">
              <span>Stack</span>
              <span>{project.stack.join(" / ")}</span>
            </div>

            <div className="metric">
              <span>Year</span>
              <span>{project.year}</span>
            </div>
          </div>

          <div className={styles.linkWrap}>
            <TransitionLink href="/" className="text-link">
              Back to index
            </TransitionLink>
          </div>
        </div>

        <div className={styles.coverWrap}>
          <Image src={project.cover} alt={project.title} fill priority sizes="100vw" className={styles.cover} />
        </div>
      </div>
    </section>
  );
}