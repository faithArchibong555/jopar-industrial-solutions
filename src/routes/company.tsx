import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Handshake, ShieldCheck, Target, Timer } from "lucide-react";

import teamImage from "@/assets/electrical-team.jpg.asset.json";
import { ContactPrompt, PageIntro } from "@/components/site/SiteElements";
import { principles } from "@/lib/company";

const principleIcons = [Target, ShieldCheck, Timer, Handshake];

export const Route = createFileRoute("/company")({
  head: () => ({
    meta: [
      { title: "Company Profile | JOPAR Global Industrial Solutions" },
      {
        name: "description",
        content:
          "Meet JOPAR Global Industrial Solutions, a Nigerian company supporting industrial supply, procurement, and engineering requirements.",
      },
      { property: "og:title", content: "Company Profile | JOPAR Global" },
      {
        property: "og:description",
        content:
          "A Nigerian industrial supply and engineering services partner built around practical support and dependable coordination.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CompanyPage,
});

function CompanyPage() {
  return (
    <>
      <PageIntro
        description="A Nigerian industrial supply, procurement, and engineering services company supporting businesses and technical teams."
        eyebrow="Company profile"
        title="A dependable partner for industrial operations."
      />
      <section className="section-block">
        <div className="content-wrap split-section">
          <div className="split-copy">
            <p className="section-kicker">Who we are</p>
            <h2 className="section-title">Practical support, from specification to supply.</h2>
            <p>
              JOPAR GLOBAL INDUSTRIAL SOLUTIONS LTD supports businesses and technical teams with the
              sourcing of industrial electrical components, equipment, and related solutions that
              help keep operations productive, safe, and dependable.
            </p>
            <p>
              Our approach is built around understanding the application, identifying suitable
              products, responding to technical requirements, and coordinating procurement with
              clear communication from enquiry through delivery.
            </p>
            <ul className="check-list">
              <li>
                <CheckCircle2 aria-hidden="true" size={18} />
                Application-led product recommendations
              </li>
              <li>
                <CheckCircle2 aria-hidden="true" size={18} />
                Specification checks and supplier verification
              </li>
              <li>
                <CheckCircle2 aria-hidden="true" size={18} />
                Clear coordination through the enquiry process
              </li>
            </ul>
          </div>
          <div className="split-media">
            <img
              alt="Industrial technicians working at electrical control equipment"
              loading="lazy"
               src="/images/electrical-team.jpg"
            />
          </div>
        </div>
      </section>

      <section className="section-block section-block--muted">
        <div className="content-wrap">
          <div className="section-header">
            <p className="section-kicker">Our working principles</p>
            <h2 className="section-title">How we work with customers and suppliers.</h2>
          </div>
          <div className="principle-grid">
            {principles.map((item, index) => {
              const Icon = principleIcons[index] ?? Target;
              return (
                <article className="principle-card" key={item.title}>
                  <span className="service-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-copy">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ContactPrompt
        description="Tell us about your operation, sourcing need, or technical requirement."
        title="Let’s discuss what your team needs."
      />
    </>
  );
}
