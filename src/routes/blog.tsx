import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BnwPage } from "@/components/BnwSite";
import { MEDIA } from "@/lib/media";

export const Route = createFileRoute("/blog")({
  head: () => ({ meta: [{ title: "Blog | BNW Developments" }] }),
  component: Blog,
});

const insights = [
  {
    title:
      "Ras Al Khaimah is no longer the Emirates' best-kept secret — it is the world's next great destination.",
    copy: "BNW's portfolio gives investors access to both Ras Al Khaimah's resort growth story and Dubai's established residential demand.",
    href: "/#opportunity",
  },
  {
    title: "Wynn Al Marjan Island is the demand driver investors are watching.",
    copy: "The upcoming integrated resort is expected to open in early 2027 and is positioned to transform Ras Al Khaimah into a global luxury tourism destination.",
    href: "/#why",
  },
  {
    title: "Why BNW residences support strong rental potential.",
    copy: "A luxury real estate investment story works best when the lifestyle, location and ownership logic are clear at a glance.",
    href: "/#portfolio",
  },
] as const;

function Blog() {
  return (
    <BnwPage>
      <section
        className="interior-hero single"
        style={{ "--hero-image": `url('${MEDIA.backgrounds.destination}')` } as CSSProperties}
      >
        <div className="hero-copy">
          <div className="eyebrow">Blog</div>
          <h1>
            Why BNW residences support <span>strong rental potential.</span>
          </h1>
          <p className="hero-text">
            A luxury real estate investment story works best when the lifestyle, location and
            ownership logic are clear at a glance.
          </p>
        </div>
      </section>
      <section className="section alt">
        <div className="section-head">
          <div>
            <div className="label">Latest Insights</div>
            <h3>Compare BNW investment opportunities.</h3>
          </div>
        </div>
        <div className="insight-grid">
          {insights.map((insight) => (
            <article className="insight-card" key={insight.title}>
              <div>
                <h2>{insight.title}</h2>
                <p style={{ marginTop: 18 }}>{insight.copy}</p>
              </div>
              <a href={insight.href}>Read Insight</a>
            </article>
          ))}
        </div>
      </section>
    </BnwPage>
  );
}
