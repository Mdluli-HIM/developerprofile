// components/projects/project-gallery.tsx
import Image from "next/image";
import { projects, Project } from "@/data/projects";
import { TransitionLink } from "@/components/transitions/transition-link";
import styles from "./project-gallery.module.css";

export function ProjectGallery({ project }: { project: Project }) {
  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <section className={styles.section}>
      <div className="site-frame">
        <div className={styles.layout}>
          <aside className={styles.rail}>
            <div className={styles.railInner}>
              <span className="section-label">Frames</span>

              <div className={styles.thumbs}>
                {project.gallery.map((image, index) => (
                  <div className={styles.thumb} key={`${image.src}-${index}`}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="160px"
                      className={styles.thumbImage}
                    />
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <div className={styles.content}>
            {project.gallery.map((image, index) => (
              <figure key={`${image.src}-${index}`} className={styles.figure}>
                <div className={styles.figureMedia}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 70vw"
                    className={styles.figureImage}
                  />
                </div>

                <figcaption className={styles.caption}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{project.title}</span>
                </figcaption>
              </figure>
            ))}

            <div className={styles.statement}>
              <span className="section-label">Approach</span>
              <h2>{project.statement}</h2>
              <p>
                Designed as a premium monochrome system where contrast, scale shifts, and image rhythm carry the
                experience. The interface stays quiet so the work can feel deliberate, confident, and cinematic.
              </p>
            </div>

            <div className={styles.related}>
              <div className={styles.relatedHead}>
                <span className="section-label">Next projects</span>
              </div>

              <div className={styles.relatedGrid}>
                {related.map((item) => (
                  <TransitionLink href={`/projects/${item.slug}`} key={item.slug} className={styles.relatedCard}>
                    <div className={styles.relatedImageWrap}>
                      <Image
                        src={item.poster}
                        alt={item.title}
                        fill
                        sizes="(max-width: 900px) 100vw, 30vw"
                        className={styles.relatedImage}
                      />
                    </div>

                    <div className={styles.relatedMeta}>
                      <span>{item.title}</span>
                      <span>{item.category}</span>
                    </div>
                  </TransitionLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}