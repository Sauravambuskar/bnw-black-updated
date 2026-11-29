import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BnwPage, LeadPanel, ProjectBrochure } from "@/components/BnwSite";
import { getProject } from "@/lib/projects";

export const Route = createFileRoute("/projects/$slug")({
  head: ({ params }) => {
    const project = getProject(params.slug);
    return {
      meta: [
        { title: project ? `${project.name} | BNW Developments` : "BNW Project" },
        {
          name: "description",
          content: project?.description ?? "BNW Developments project information.",
        },
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <BnwPage>
        <section className="interior-hero single">
          <div className="hero-copy">
            <div className="eyebrow">Featured Portfolio</div>
            <h1>
              Project <span>not found.</span>
            </h1>
            <div className="hero-actions">
              <a href="/projects" className="btn primary">
                View Projects
              </a>
            </div>
          </div>
        </section>
      </BnwPage>
    );
  }

  const heroStyle = { "--hero-image": `url('${project.image}')` } as CSSProperties;

  return (
    <BnwPage>
      <section className="interior-hero" style={heroStyle}>
        <div className="hero-copy">
          <div className="eyebrow">{project.tag}</div>
          <h1>{project.name}</h1>
          {project.brand && (
            <p
              className="hero-text"
              style={{
                color: "#d9b45c",
                fontWeight: 800,
                letterSpacing: ".14em",
                textTransform: "uppercase",
              }}
            >
              {project.brand} · {project.tagline}
            </p>
          )}
          <p className="hero-text">{project.description}</p>
          <div className="hero-actions">
            <ProjectBrochure project={project} />
            <a href="#contact" className="btn primary">
              Request Details
            </a>
          </div>
        </div>
        <LeadPanel
          title={`Request ${project.name} availability`}
          copy="Receive current prices, floor plans, payment options, and rental-yield assumptions."
          project={project.name}
        />
      </section>

      <section className="section alt">
        <div className="section-head">
          <div>
            <div className="label">Project Details</div>
            <h3>{project.name}</h3>
          </div>
          <p className="section-intro">{project.description}</p>
        </div>
        <div className="detail-grid">
          {project.meta.map((item) => (
            <div className="detail-item" key={item}>
              <b>{item}</b>
            </div>
          ))}
        </div>
        <p className="section-intro" style={{ marginTop: 24, maxWidth: 760, fontSize: 11 }}>
          Return figures are projections only and are not guaranteed. Buyers should verify rental
          assumptions, expenses, handover date, service charges, fees and market data before making
          a purchase decision.
        </p>
      </section>

      <section className="section">
        <div className="project-overview-grid">
          <div className="project-overview-copy">
            <div className="label">Project Overview</div>
            <h3>{project.name}</h3>
            <p style={{ marginTop: 22 }}>{project.overview}</p>
          </div>
          <div className="project-detail-panels">
            <div className="project-detail-panel">
              <h4>Residence Types</h4>
              <ul className="detail-list">
                {project.residenceTypes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="project-detail-panel">
              <h4>Amenities</h4>
              <ul className="detail-list">
                {project.amenities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="project-detail-panel" style={{ gridColumn: "1 / -1" }}>
              <h4>Location & Connectivity</h4>
              <ul className="detail-list">
                {project.locationHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="section-head">
          <div>
            <div className="label">Project Gallery</div>
            <h3>Inside {project.name}.</h3>
          </div>
          <p className="section-intro">
            Architecture, amenities, interiors, and residence details from the official project
            brochure.
          </p>
        </div>
        <div className={`project-gallery${project.gallery.length <= 2 ? " compact" : ""}`}>
          {project.gallery.map((image) => (
            <a
              key={image.src}
              href={image.src}
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item"
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
            </a>
          ))}
        </div>
      </section>

      <section className="brochure-band">
        <div>
          <div className="label">Official Project Brochure</div>
          <h3>Review complete project details and availability.</h3>
          <p>
            Download the locally stored brochure or send an enquiry for current prices, floor plans,
            and payment options.
          </p>
        </div>
        <div className="brochure-actions">
          <ProjectBrochure project={project} />
          <a href="#contact" className="btn primary">
            Request Details
          </a>
        </div>
      </section>
    </BnwPage>
  );
}
