import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BnwPage, LeadPanel } from "@/components/BnwSite";
import { MEDIA } from "@/lib/media";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact Us | BNW Developments" }] }),
  component: Contact,
});

function Contact() {
  return (
    <BnwPage>
      <section
        className="interior-hero"
        style={{ "--hero-image": `url('${MEDIA.backgrounds.hero}')` } as CSSProperties}
      >
        <div className="hero-copy">
          <div className="eyebrow">Contact Us</div>
          <h1>
            Request BNW availability, prices, and <span>return projections.</span>
          </h1>
          <p className="hero-text">
            Speak with an advisor to compare suitable BNW residences, understand payment plans,
            review possible rental income, and secure preferred units before availability changes.
          </p>
        </div>
        <LeadPanel
          title="Request BNW availability"
          copy="Receive current prices, floor plans, payment options, and rental-yield assumptions for BNW opportunities."
        />
      </section>
    </BnwPage>
  );
}
