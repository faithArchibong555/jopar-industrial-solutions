import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Cog,
  Factory,
  FlaskConical,
  Fuel,
  HardHat,
  Ship,
  Truck,
  Waves,
  Zap,
} from "lucide-react";

import industryImage from "@/assets/industry-environments.jpg.asset.json";
import { ContactPrompt, MediaSlot, PageIntro } from "@/components/site/SiteElements";
import { industries } from "@/lib/company";

const industryIcons = [
  Fuel,
  Factory,
  Ship,
  FlaskConical,
  HardHat,
  Zap,
  Cog,
  Waves,
  Truck,
  Factory,
  FlaskConical,
  Building2,
];

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Support | JOPAR Global" },
      {
        name: "description",
        content:
          "JOPAR Global provides industrial supply, procurement, and engineering support across energy, manufacturing, marine, utilities, infrastructure, and more.",
      },
      { property: "og:title", content: "Industries We Support | JOPAR Global" },
      {
        property: "og:description",
        content:
          "Industrial procurement and engineering support for diverse operating environments and maintenance teams.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <>
      <PageIntro
        description="Industrial supply, procurement, and engineering support for organisations operating across critical sectors."
        eyebrow="Industries & project environments"
        title="Supporting diverse industries."
      />
      <section className="section-block">
        <div className="content-wrap">
          <div className="industry-feature">
            <div className="industry-feature-copy">
              <p className="section-kicker">Sectors we support</p>
              <h2>For the work behind every operation.</h2>
              <p>
                From production and utilities to infrastructure and marine environments, we
                coordinate supply and technical support around the needs of each enquiry.
              </p>
            </div>
            <div className="industry-feature-media">
              <img
                alt="Illustrative industrial production and marine environments"
                fetchPriority="high"
               src="/images/industry-environments.jpg"
              />
            </div>
          </div>
          <p className="fine-print">
            Illustrative industry imagery; not a representation of completed JOPAR projects.
          </p>
        </div>
      </section>
      <section className="section-block section-block--muted">
        <div className="content-wrap">
          <div className="section-header">
            <p className="section-kicker">Operating environments</p>
            <h2 className="section-title">Requirements vary. The details matter.</h2>
            <p className="section-lead">
              Product selection and sourcing are considered against the customer’s specification,
              operating conditions, and availability.
            </p>
          </div>
          <div className="industry-grid">
            {industries.map((industry, index) => {
              const Icon = industryIcons[index] ?? Factory;
              return (
                <article className="industry-card industry-card--media" key={industry.title}>
                  <MediaSlot alt={industry.imageAlt} src={industry.image} />
                  <div className="industry-card-body">
                    <Icon aria-hidden="true" size={20} />
                    <div>
                      <h3>{industry.title}</h3>
                      <p>{industry.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <ContactPrompt
        description="Tell us which equipment, project, or plant requirement your team is working on."
        title="Let’s discuss your operating environment."
      />
    </>
  );
}
