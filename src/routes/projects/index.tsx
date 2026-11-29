import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BnwPage, LeadPanel, ProjectCards } from "@/components/BnwSite";
import { MEDIA } from "@/lib/media";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Featured Projects | BNW Developments" },
      {
        name: "description",
        content: "Compare BNW opportunities across Dubai, RAK Central, and Al Marjan Island.",
      },
    ],
  }),
  component: FeaturedProjects,
});

function FeaturedProjects() {
  return (
    <BnwPage>
      <section
        className="interior-hero"
        style={{ "--hero-image": `url('${MEDIA.backgrounds.hero}')` } as CSSProperties}
      >
        <div className="hero-copy">
          <div className="eyebrow">Featured Portfolio</div>
          <h1>
            Compare BNW <span>investment opportunities.</span>
          </h1>
          <p className="hero-text">
            Review Orvessa, Taj Wellington Mews, Radisson Blu, and Tonino Lamborghini Residences,
            then request the latest availability, payment options, and rental-yield assumptions.
          </p>
          <div className="hero-actions">
            <a href="#portfolio" className="btn secondary">
              View Projects
            </a>
          </div>
        </div>
        <LeadPanel
          title="Request BNW availability"
          copy="Receive current prices, floor plans, payment options, and rental-yield assumptions for BNW opportunities."
        />
      </section>

      <section className="section" id="portfolio">
        <div className="section-head">
          <div>
            <div className="label">Featured Portfolio</div>
            <h3>Compare BNW investment opportunities.</h3>
          </div>
          <p className="section-intro">
            Review Orvessa, Taj Wellington Mews, Radisson Blu, and Tonino Lamborghini Residences,
            then request the latest availability, payment options, and rental-yield assumptions.
          </p>
        </div>
        <ProjectCards />
      </section>
    </BnwPage>
  );
}
