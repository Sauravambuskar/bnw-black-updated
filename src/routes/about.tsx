import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BnwPage } from "@/components/BnwSite";
import { MEDIA } from "@/lib/media";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Us | BNW Developments" }] }),
  component: About,
});

function About() {
  return (
    <BnwPage>
      <section
        className="interior-hero single"
        style={{ "--hero-image": `url('${MEDIA.backgrounds.rationale}')` } as CSSProperties}
      >
        <div className="hero-copy">
          <div className="eyebrow">About Us</div>
          <h1>
            BNW branded <span>residences.</span>
          </h1>
          <p className="hero-text">
            BNW's portfolio gives investors access to both Ras Al Khaimah's resort growth story and
            Dubai's established residential demand.
          </p>
          <p className="hero-text">
            A luxury real estate investment story works best when the lifestyle, location and
            ownership logic are clear at a glance.
          </p>
          <div className="hero-actions">
            <a href="/projects" className="btn primary">
              View Projects
            </a>
            <a href="/contact" className="btn secondary">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </BnwPage>
  );
}
