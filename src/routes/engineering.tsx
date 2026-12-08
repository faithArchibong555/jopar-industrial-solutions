import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Settings2, Wrench } from "lucide-react";

import teamImage from "@/assets/electrical-team.jpg.asset.json";
import { ContactPrompt, MediaSlot, PageIntro } from "@/components/site/SiteElements";
import { capabilities, capabilityMedia } from "@/lib/company";

export const Route = createFileRoute("/engineering")({
  head: () => ({
    meta: [
      { title: "Engineering Support & Services | JOPAR Global" },
      {
        name: "description",
        content:
          "Explore JOPAR Global’s engineering support for electrical inspection, control panels, troubleshooting, motors, pumps, automation, and instrumentation.",
      },
      { property: "og:title", content: "Engineering Support & Services | JOPAR Global" },
      {
        property: "og:description",
        content:
          "Practical technical support for industrial operations, plant maintenance, equipment sourcing, and replacement guidance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EngineeringPage,
});

function EngineeringPage() {
  return (
    <>
      <PageIntro
        dark
        description="Practical technical support for industrial operations and maintenance teams."
        eyebrow="Engineering capability"
        title="Technical support grounded in the application."
      />
      <section className="section-block">
        <div className="content-wrap split-section">
          <div className="split-media">
            <img
              alt="Illustrative electrical inspection and maintenance work at a control panel"
              loading="lazy"
             src="/images/electrical-team.jpg"
            />
          </div>
          <div className="split-copy">
            <p className="section-kicker">Engineering in action</p>
            <h2 className="section-title">
              Support for equipment, applications, and maintenance needs.
            </h2>
            <p>
              We help teams identify suitable products, coordinate replacement options, and work
              through technical requirements for operational and project needs.
            </p>
            <ul className="check-list">
              <li>
                <CheckCircle2 aria-hidden="true" size={18} />
                Product identification and specification matching
              </li>
              <li>
                <CheckCircle2 aria-hidden="true" size={18} />
                Replacement guidance for equipment and components
              </li>
              <li>
                <CheckCircle2 aria-hidden="true" size={18} />
                Procurement coordination for maintenance and projects
              </li>
            </ul>
            <p className="fine-print">
              Illustrative industrial engineering imagery for corporate presentation.
            </p>
          </div>
        </div>
      </section>
      <section className="section-block section-block--muted">
        <div className="content-wrap">
          <div className="section-header">
            <p className="section-kicker">Engineering support</p>
            <h2 className="section-title">Practical capabilities for industrial teams.</h2>
          </div>
          <div className="capability-grid">
            {capabilities.map((capability, index) => (
              <article className="capability-card capability-card--media" key={capability}>
                <MediaSlot
                  alt={capabilityMedia[index]?.imageAlt ?? capability}
                  src={capabilityMedia[index]?.image}
                />
                <div className="capability-card-body">
                  <span className="capability-icon">
                    {index % 2 === 0 ? (
                      <Wrench aria-hidden="true" />
                    ) : (
                      <Settings2 aria-hidden="true" />
                    )}
                  </span>
                  <h3 className="card-title">{capability}</h3>
                </div>
              </article>
            ))}
          </div>
          <p className="fine-print">
            Specific scope, product compatibility, availability, and delivery details are confirmed
            for each enquiry.
          </p>
          <Link className="section-link" to="/contact">
            Discuss an engineering requirement <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
      <ContactPrompt
        description="Share a specification, equipment make and model, or maintenance requirement with our team."
        title="What does your operation need?"
      />
    </>
  );
}