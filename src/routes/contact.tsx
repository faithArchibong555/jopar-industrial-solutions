import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/site/SiteElements";
import { company } from "@/lib/company";

const whatsappUrl = `https://wa.me/${company.phoneHref.replace("+", "")}?text=${encodeURIComponent("Hello JOPAR Global, I would like to discuss an industrial supply or engineering requirement.")}`;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & RFQ Enquiries | JOPAR Global" },
      {
        name: "description",
        content:
          "Contact JOPAR Global for industrial RFQs, OEM parts sourcing, project requirements, procurement support, and technical enquiries.",
      },
      { property: "og:title", content: "Contact & RFQ Enquiries | JOPAR Global" },
      {
        property: "og:description",
        content:
          "Reach the JOPAR Global team for industrial supply, procurement, engineering support, and business partnerships.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageIntro
        dark
        description="A direct channel for industrial buyers, suppliers, and project partners."
        eyebrow="Corporate enquiries • Procurement • Partnerships"
        title="Let’s work together."
      />
      <section className="section-block">
        <div className="content-wrap contact-grid">
          <div>
            <div className="section-header">
              <p className="section-kicker">Contact the right team</p>
              <h2 className="section-title">Talk with JOPAR.</h2>
              <p className="section-lead">
                We welcome product sourcing requests, RFQs, project requirements, supplier
                engagement, and technical procurement enquiries.
              </p>
            </div>
            <div className="contact-list">
              <div className="contact-row">
                <span className="contact-row-label">Phone & WhatsApp</span>
                <a className="contact-row-value" href={`tel:${company.phoneHref}`}>
                  <Phone aria-hidden="true" size={16} /> {company.phone}
                </a>
              </div>
              {company.emails.map((email) => (
                <div className="contact-row" key={email.address}>
                  <span className="contact-row-label">{email.label}</span>
                  <a className="contact-row-value" href={`mailto:${email.address}`}>
                    <Mail aria-hidden="true" size={16} /> {email.address}
                  </a>
                </div>
              ))}
              <div className="contact-row">
                <span className="contact-row-label">Office</span>
                <a
                  className="contact-row-value"
                  href={company.mapUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <MapPin aria-hidden="true" size={16} /> {company.address}
                </a>
              </div>
              <div className="contact-row">
                <span className="contact-row-label">Website</span>
                <a
                  className="contact-row-value"
                  href={`https://${company.website}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  {company.website} <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              </div>
            </div>
          </div>
          <aside className="rfq-panel">
            <p className="section-kicker">Help us respond to your RFQ faster</p>
            <h2>Include the details you have.</h2>
            <p>
              Share the item description, manufacturer, part number or model, technical
              specification, quantity, delivery location, and required delivery date. Datasheets or
              clear equipment nameplate photos are helpful where available.
            </p>
            <ul className="plain-list">
              <li>Requests for quotation and tender enquiries</li>
              <li>OEM parts, electrical spares, and equipment sourcing</li>
              <li>Bills of materials and specification matching</li>
              <li>Supplier registration and business partnerships</li>
            </ul>
            <div className="action-row">
              <Button asChild className="hero-primary">
                <a
                  href={`mailto:sales@joparglobal.com.ng?subject=${encodeURIComponent("Industrial RFQ / Supply Enquiry")}`}
                >
                  Email sales <Mail aria-hidden="true" size={16} />
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={whatsappUrl} rel="noreferrer" target="_blank">
                  WhatsApp <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
