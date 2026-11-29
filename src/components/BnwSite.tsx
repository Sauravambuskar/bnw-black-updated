import type { CSSProperties, ReactNode } from "react";
import { BrochureGate } from "@/components/BrochureGate";
import { LeadForm } from "@/components/LeadForm";
import { MEDIA } from "@/lib/media";
import { PROJECTS, type BnwProject } from "@/lib/projects";

const sharedStyles = `
:root{--ink:#080806;--ink-soft:#11100c;--paper:#f6f1e7;--muted:#b9ad95;--line:rgba(219,183,95,.22);--gold:#d9b45c;--gold-soft:#f0d58b;--white:#fffdf7;--serif:'Cormorant Garamond',Georgia,serif;--sans:'Inter','Segoe UI',Arial,sans-serif}
.bnw *{box-sizing:border-box;margin:0;padding:0}
.bnw{font-family:var(--sans);background:var(--ink);color:var(--paper);-webkit-font-smoothing:antialiased;overflow-x:hidden;min-height:100vh}
.bnw a{color:inherit;text-decoration:none}.bnw img{display:block;max-width:100%}
.bnw .page{min-height:100vh;background:radial-gradient(circle at 78% 5%,rgba(217,180,92,.16),transparent 30%),linear-gradient(180deg,#060604 0%,#0c0b08 46%,#050504 100%)}
.bnw .nav{position:fixed;top:0;left:0;right:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:14px clamp(20px,4vw,64px);background:rgba(8,8,6,.9);border-bottom:1px solid var(--line);backdrop-filter:blur(18px)}
.bnw .brand-logo{display:block;height:72px;width:auto;object-fit:contain}.bnw .footer .brand-logo{height:56px;opacity:.9}
.bnw .nav-links{display:flex;align-items:center;gap:26px;list-style:none;color:var(--muted);font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase}.bnw .nav-links a:hover{color:var(--gold-soft)}
.bnw .nav-action{display:inline-flex;align-items:center;justify-content:center;min-height:38px;padding:0 18px;border:1px solid var(--gold);background:var(--gold);color:#151008;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;transition:.25s ease;cursor:pointer}.bnw .nav-action:hover{background:var(--gold-soft);transform:translateY(-1px)}
.bnw .interior-hero{position:relative;min-height:680px;display:grid;grid-template-columns:minmax(0,1.02fr) minmax(360px,.66fr);gap:36px;align-items:center;padding:126px clamp(20px,5vw,76px) 64px;overflow:hidden;background:#060604}
.bnw .interior-hero:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 82% 22%,rgba(217,180,92,.24),transparent 28%),linear-gradient(90deg,rgba(5,5,4,.98) 0%,rgba(8,8,6,.88) 54%,rgba(8,8,6,.6) 100%),var(--hero-image,none) center/cover no-repeat;opacity:.94}
.bnw .interior-hero:after{content:"";position:absolute;inset:auto 0 0;height:24vh;background:linear-gradient(180deg,transparent,var(--ink))}.bnw .interior-hero.single{grid-template-columns:minmax(0,900px);min-height:520px}.bnw .hero-copy,.bnw .lead-panel{position:relative;z-index:2;min-width:0}
.bnw .eyebrow{display:inline-flex;align-items:center;gap:12px;color:var(--gold-soft);font-size:11px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;margin-bottom:16px}.bnw .eyebrow:before{content:"";width:34px;height:1px;background:var(--gold)}
.bnw h1{font-family:var(--serif);font-size:clamp(42px,5vw,72px);line-height:.9;font-weight:600;letter-spacing:0;max-width:780px;color:var(--white)}.bnw h1 span{color:var(--gold-soft);font-style:italic}
.bnw .hero-text{max-width:650px;margin-top:18px;color:#d8ceb8;font-size:15.5px;line-height:1.58}.bnw .hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.bnw .btn{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:0 20px;border:1px solid var(--gold);font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;transition:.25s ease;cursor:pointer}.bnw .btn.primary{background:var(--gold);color:#151008}.bnw .btn.primary:hover{background:var(--gold-soft);transform:translateY(-1px)}.bnw .btn.secondary{color:var(--paper);background:rgba(255,255,255,.04)}.bnw .btn.secondary:hover{background:rgba(217,180,92,.1);color:var(--gold-soft)}
.bnw .lead-panel{align-self:stretch;display:flex;align-items:center}.bnw .form-card{width:100%;min-width:0;padding:26px;border:1px solid rgba(217,180,92,.34);background:rgba(10,10,8,.9);box-shadow:0 24px 70px rgba(0,0,0,.44);backdrop-filter:blur(12px)}.bnw .form-card h2{font-family:var(--serif);font-size:30px;line-height:1;font-weight:600;color:var(--white);margin-bottom:8px}.bnw .form-card p{color:var(--muted);font-size:12.5px;line-height:1.55;margin-bottom:16px}
.bnw input:not([type="checkbox"]):not([type="radio"]),.bnw select,.bnw textarea{width:100%;min-height:42px;border:1px solid rgba(217,180,92,.28);background:rgba(255,255,255,.04);color:var(--paper);font-family:var(--sans);font-size:13px;padding:0 13px;outline:none;border-radius:0}.bnw input[type="checkbox"]{width:16px;height:16px;min-height:0;accent-color:var(--gold);cursor:pointer;flex-shrink:0}.bnw textarea{height:78px;padding-top:12px;resize:vertical}.bnw input::placeholder,.bnw textarea::placeholder{color:#837965}.bnw input:focus,.bnw select:focus,.bnw textarea:focus{border-color:var(--gold);background:rgba(217,180,92,.08)}.bnw option{background:#11100c}
.bnw .section{padding:92px clamp(20px,5vw,76px);background:#060604}.bnw .section.alt{background:#0b0a08;border-top:1px solid rgba(217,180,92,.12);border-bottom:1px solid rgba(217,180,92,.12)}.bnw .section-head{display:flex;align-items:end;justify-content:space-between;gap:30px;margin-bottom:36px}.bnw .label{font-size:12px;font-weight:900;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin-bottom:12px}.bnw h3{font-family:var(--serif);font-size:clamp(38px,5vw,68px);line-height:.98;font-weight:600;max-width:760px;color:var(--white)}.bnw .section-intro{max-width:560px;color:var(--muted);line-height:1.75;font-size:15px}
.bnw .projects{display:grid;grid-template-columns:1fr;gap:22px}.bnw .project{min-height:440px;position:relative;overflow:hidden;border:1px solid rgba(217,180,92,.3);background:#111;display:grid;grid-template-columns:minmax(320px,.74fr) 1fr;transition:transform .25s ease,border-color .25s ease}.bnw .project:hover{transform:translateY(-3px);border-color:rgba(217,180,92,.58)}.bnw .project-media{position:relative;min-height:440px;background-color:#111;background-position:center;background-repeat:no-repeat;overflow:hidden}.bnw .project-media:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.02),rgba(0,0,0,.54))}.bnw .project-content{position:relative;padding:42px;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(135deg,rgba(12,11,8,.98),rgba(22,18,10,.92))}.bnw .project-index{position:absolute;top:28px;right:34px;font-family:var(--serif);font-size:46px;line-height:.9;color:rgba(240,213,139,.54)}.bnw .tag{display:inline-block;width:max-content;border:1px solid rgba(217,180,92,.45);color:var(--gold-soft);font-size:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:8px 10px;margin-bottom:18px}.bnw .project h4{font-family:var(--serif);font-size:clamp(38px,4.4vw,64px);line-height:.92;color:var(--white);margin-bottom:14px;max-width:560px}.bnw .project h4 a:hover{color:var(--gold-soft)}.bnw .project p{color:#d7ceb9;font-size:15px;line-height:1.72;max-width:620px}.bnw .project-meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px}.bnw .project-meta span{border:1px solid rgba(217,180,92,.34);background:rgba(8,8,6,.66);color:#f0d58b;font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:8px 10px}.bnw .project-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}.bnw .project-actions a,.bnw .project-actions button{display:flex;align-items:center;justify-content:center;min-height:42px;min-width:156px;border:1px solid rgba(217,180,92,.42);font:900 10px var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--gold-soft);background:rgba(8,8,6,.58);white-space:nowrap;padding:0 14px;cursor:pointer}.bnw .project-actions .reserve{background:var(--gold);color:#121008;border-color:var(--gold)}
.bnw .detail-grid{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid rgba(217,180,92,.3);background:rgba(8,8,6,.72)}.bnw .detail-item{padding:26px;border-right:1px solid rgba(217,180,92,.22)}.bnw .detail-item:last-child{border-right:0}.bnw .detail-item b{display:block;font-family:var(--serif);font-size:34px;line-height:1;color:var(--gold-soft)}
.bnw .project-overview-grid{display:grid;grid-template-columns:minmax(0,1.04fr) minmax(420px,.96fr);gap:56px;align-items:start}.bnw .project-overview-copy p{color:#d7ceb9;font-size:16px;line-height:1.82;max-width:720px}.bnw .project-detail-panels{display:grid;grid-template-columns:1fr 1fr;gap:14px}.bnw .project-detail-panel{border:1px solid rgba(217,180,92,.28);background:rgba(8,8,6,.72);padding:24px}.bnw .project-detail-panel h4{font-family:var(--serif);font-size:27px;line-height:1;color:var(--white);margin-bottom:15px}.bnw .detail-list{list-style:none}.bnw .detail-list li{padding:9px 0;border-bottom:1px solid rgba(217,180,92,.16);color:var(--muted);font-size:12px;line-height:1.5}.bnw .detail-list li:last-child{border-bottom:0;padding-bottom:0}
.bnw .project-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.bnw .gallery-item{display:block;aspect-ratio:16/10;overflow:hidden;border:1px solid rgba(217,180,92,.3);background:#080806}.bnw .gallery-item img{width:100%;height:100%;object-fit:cover;transition:transform .35s ease}.bnw .gallery-item:hover img{transform:scale(1.015)}.bnw .project-gallery.compact .gallery-item img{object-fit:contain}
.bnw .brochure-band{padding:76px clamp(20px,5vw,76px);background:linear-gradient(120deg,#11100c,#1b160d 48%,#293527);border-top:1px solid var(--line);border-bottom:1px solid var(--line);display:grid;grid-template-columns:1fr auto;gap:30px;align-items:center}.bnw .brochure-band h3{max-width:860px}.bnw .brochure-band p{max-width:650px;color:var(--muted);line-height:1.75;margin-top:16px}.bnw .brochure-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end}
.bnw .insight-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.bnw .insight-card{min-height:280px;border:1px solid rgba(217,180,92,.28);background:rgba(8,8,6,.72);padding:26px;display:flex;flex-direction:column;justify-content:space-between;gap:28px}.bnw .insight-card h2{font-family:var(--serif);font-size:34px;line-height:1;color:var(--white)}.bnw .insight-card p{color:var(--muted);font-size:13px;line-height:1.68}.bnw .insight-card a{color:var(--gold-soft);font-size:10px;font-weight:900;letter-spacing:.1em;text-transform:uppercase}
.bnw .footer{padding:36px clamp(20px,5vw,76px);display:flex;justify-content:space-between;gap:20px;align-items:center;color:#8f846e;font-size:12px;border-top:1px solid rgba(217,180,92,.12)}
@media (max-width:980px){.bnw .nav-links{display:none}.bnw .interior-hero{grid-template-columns:1fr;min-height:auto;padding:112px 24px 58px;gap:28px}.bnw .lead-panel{align-self:auto}.bnw .project{grid-template-columns:1fr}.bnw .project-media{min-height:280px}.bnw .project-content{padding:30px}.bnw .section-head{display:block}.bnw .section-intro{margin-top:18px}.bnw .project-overview-grid{grid-template-columns:1fr;gap:34px}.bnw .insight-grid{grid-template-columns:1fr}.bnw .brochure-band{grid-template-columns:1fr;padding:70px 24px}.bnw .brochure-actions{justify-content:flex-start}.bnw .footer{display:block;text-align:center}.bnw .footer p{margin-top:18px}}
@media (max-width:640px){.bnw .nav{padding:12px 16px;gap:12px}.bnw .nav-action{min-height:36px;padding:0 12px;font-size:10px;letter-spacing:.06em}.bnw .brand-logo{height:52px}.bnw .interior-hero{padding:96px 18px 48px;gap:24px}.bnw h1{font-size:38px;line-height:.95}.bnw .hero-text{font-size:14.5px}.bnw .hero-actions{flex-direction:column}.bnw .hero-actions .btn{width:100%}.bnw .form-card{padding:20px}.bnw .section,.bnw .section.alt{padding:64px 18px}.bnw h3{font-size:34px}.bnw .project-media{min-height:220px}.bnw .project-content{padding:24px 22px}.bnw .project-index{font-size:34px;top:18px;right:22px}.bnw .project h4{font-size:30px}.bnw .project p{font-size:14px}.bnw .project-actions{flex-direction:column}.bnw .project-actions a,.bnw .project-actions button{width:100%}.bnw .detail-grid{grid-template-columns:1fr}.bnw .detail-item{border-right:0;border-bottom:1px solid rgba(217,180,92,.22)}.bnw .detail-item:last-child{border-bottom:0}.bnw .project-detail-panels,.bnw .project-gallery{grid-template-columns:1fr}.bnw .project-overview-copy p{font-size:14px}.bnw .brochure-band{padding:60px 18px}.bnw .brochure-actions{flex-direction:column}.bnw .brochure-actions .btn{width:100%}.bnw .footer{padding:28px 18px;font-size:11.5px}.bnw .footer .brand-logo{height:46px;margin:0 auto}}
`;

const projectDropdownStyles = `
.bnw .nav-projects{position:relative}
.bnw .project-dropdown{position:absolute;top:calc(100% + 20px);left:50%;z-index:30;width:310px;padding:8px;list-style:none;background:rgba(8,8,6,.98);border:1px solid rgba(217,180,92,.3);box-shadow:0 24px 60px rgba(0,0,0,.46);opacity:0;visibility:hidden;pointer-events:none;transform:translate(-50%,8px);transition:opacity .2s ease,transform .2s ease,visibility .2s ease}
.bnw .project-dropdown:before{content:"";position:absolute;left:0;right:0;top:-20px;height:20px}
.bnw .nav-projects:hover .project-dropdown,.bnw .nav-projects:focus-within .project-dropdown{opacity:1;visibility:visible;pointer-events:auto;transform:translate(-50%,0)}
.bnw .project-dropdown li+li{border-top:1px solid rgba(217,180,92,.16)}
.bnw .project-dropdown a{display:block;padding:12px 14px;color:var(--muted);font-size:11px;line-height:1.4;letter-spacing:.06em;text-transform:uppercase;white-space:normal}
.bnw .project-dropdown a:hover,.bnw .project-dropdown a:focus{color:var(--gold-soft);background:rgba(217,180,92,.08);outline:none}
`;

export function BnwStyles() {
  return <style dangerouslySetInnerHTML={{ __html: sharedStyles }} />;
}

export function BnwHeader() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: projectDropdownStyles }} />
      <nav className="nav">
        <a href="/" aria-label="BNW Developments home">
          <img src={MEDIA.brand.logo} alt="BNW Developments" className="brand-logo" />
        </a>
        <ul className="nav-links">
          <li>
            <a href="/">Home</a>
          </li>
          <li className="nav-projects">
            <a href="/projects" aria-haspopup="true">
              Featured Projects
            </a>
            <ul className="project-dropdown" aria-label="Featured projects">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <a href={`/projects/${project.slug}`}>{project.name}</a>
                </li>
              ))}
            </ul>
          </li>
          <li>
            <a href="/about">About Us</a>
          </li>
          <li>
            <a href="/blog">Blog</a>
          </li>
          <li>
            <a href="/contact">Contact Us</a>
          </li>
        </ul>
        <a href="/contact" className="nav-action">
          Get Details
        </a>
      </nav>
    </>
  );
}

export function BnwFooter() {
  return (
    <footer className="footer">
      <img src={MEDIA.brand.logo} alt="BNW Developments" className="brand-logo" />
      <p>
        BNW Developments investor information. Possible returns are projections and not guaranteed;
        final details are subject to availability, fees, and market conditions.
      </p>
    </footer>
  );
}

export function BnwPage({ children }: { children: ReactNode }) {
  return (
    <div className="bnw">
      <BnwStyles />
      <div className="page">
        <BnwHeader />
        {children}
        <BnwFooter />
      </div>
    </div>
  );
}

export function LeadPanel({
  title,
  copy,
  project,
}: {
  title: string;
  copy: string;
  project?: string;
}) {
  return (
    <div className="lead-panel" id="contact">
      <div className="form-card">
        <h2>{title}</h2>
        <p>{copy}</p>
        <LeadForm defaultProject={project} />
      </div>
    </div>
  );
}

export function ProjectCards({ projects = PROJECTS }: { projects?: readonly BnwProject[] }) {
  return (
    <div className="projects">
      {projects.map((project, index) => {
        const mediaStyle: CSSProperties = {
          backgroundImage: `url('${project.image}')`,
          backgroundSize: project.imageFit ?? "cover",
          backgroundColor: project.imageFit === "contain" ? "#0a0a0a" : "#111",
        };
        return (
          <article key={project.slug} className="project">
            <a
              href={`/projects/${project.slug}`}
              className="project-media"
              style={mediaStyle}
              aria-label={`View ${project.name}`}
            />
            <div className="project-content">
              <div className="project-index">{String(index + 1).padStart(2, "0")}</div>
              <span className="tag">{project.tag}</span>
              <h4>
                <a href={`/projects/${project.slug}`}>{project.name}</a>
              </h4>
              {project.brand && (
                <p
                  style={{
                    color: "#d9b45c",
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    margin: "-6px 0 10px",
                  }}
                >
                  {project.brand} · {project.tagline}
                </p>
              )}
              <p>{project.description}</p>
              <div className="project-meta">
                {project.meta.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="project-actions">
                <a href={`/projects/${project.slug}`}>View Project</a>
                <a href={`/projects/${project.slug}#contact`} className="reserve">
                  Reserve Unit
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ProjectBrochure({ project }: { project: BnwProject }) {
  return (
    <BrochureGate pdfUrl={project.brochure} projectName={project.name} className="btn secondary" />
  );
}
