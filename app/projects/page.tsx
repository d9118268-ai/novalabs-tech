import { projects } from "../../lib/projects";
import Image from "next/image";

export default function ProjectsPage() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1 style={{ fontFamily: "var(--font-mono)", color: "var(--accent-color)" }}>
        C:\NovaLabs&gt; dir projects
      </h1>
      <div className="project-grid">
        {projects.map((project, index) => {
          const CardContent = (
            <div className="project-card">
              <div className="project-card-image">
                  {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{ objectFit: "cover", objectPosition: "top" }}
                  />
                ) : (
                  <div style={{ fontFamily: "var(--font-mono)" }}>
                    &gt; {project.name.toLowerCase()}
                  </div>
                )}
              </div>
              <div className="project-card-content">
                <h2 style={{ fontSize: "1.2rem", margin: "0 0 0.5rem 0" }}>
                  <strong>{project.name}</strong>
                </h2>
                <p style={{ fontStyle: "italic", margin: "0 0 1rem 0" }}>
                  {project.description}
                </p>
                <span
                  style={{
                    display: "inline-block",
                    padding: "0.2rem 0.5rem",
                    border: "1px solid var(--accent-color)",
                    fontSize: "0.8rem",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {project.url ? "LIVE" : "IN PROGRESS"}
                </span>
              </div>
            </div>
          );

          return project.url ? (
            <a
              key={index}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card-link"
            >
              {CardContent}
            </a>
          ) : (
            <div key={index}>{CardContent}</div>
          );
        })}
      </div>
    </main>
  );
}
