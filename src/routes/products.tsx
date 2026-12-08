import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import controlPanel from "@/assets/control-panel.jpg.asset.json";
import electricMotor from "@/assets/electric-motor.jpg.asset.json";
import industrialDrive from "@/assets/industrial-drive.jpg.asset.json";
import industrialProducts from "@/assets/industrial-products.jpg.asset.json";
import industrialPump from "@/assets/industrial-pump.jpg.asset.json";
import industrialSensor from "@/assets/industrial-sensor.jpg.asset.json";
import testInstruments from "@/assets/test-instruments.jpg.asset.json";
import { ContactPrompt, MediaSlot, PageIntro } from "@/components/site/SiteElements";
import { brands, productCategories } from "@/lib/company";

const productImages: Record<string, string> = {
   "control-panel": "/images/control-panel.jpg",
  "industrial-pump": "/images/industrial-pump.jpg",
  "industrial-drive": "/images/industrial-drive.jpg",
  "industrial-products": "/images/industrial-products.jpg",
  "industrial-sensor": "/images/industrial-sensor.jpg",
  "test-instruments": "/images/test-instruments.jpg",
};

const productAlts: Record<string, string> = {
  "industrial-pump": "Industrial pump and motor",
};

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Industrial Products & OEM Sourcing | JOPAR Global" },
      {
        name: "description",
        content:
          "Explore industrial electrical, automation, motor, pump, instrumentation, and maintenance-spares sourcing through JOPAR Global.",
      },
      { property: "og:title", content: "Industrial Products & OEM Sourcing | JOPAR Global" },
      {
        property: "og:description",
        content:
          "Product identification and sourcing support across industrial electrical, automation, instrumentation, and mechanical equipment.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <>
      <PageIntro
        dark
        description="Industrial electrical, automation, instrumentation, and mechanical equipment sourcing, subject to specification and availability."
        eyebrow="Products & supply categories"
        title="The components that keep operations moving."
      />
      <section className="section-block">
        <div className="content-wrap">
          <div className="section-header">
            <p className="section-kicker">Supply categories</p>
            <h2 className="section-title">Sourcing matched to the equipment and application.</h2>
            <p className="section-lead">
              Share a manufacturer, model, part number, or technical specification and we can
              coordinate product identification and sourcing support.
            </p>
          </div>
          <div className="product-grid">
            {productCategories.map((item) => (
              <article className="product-card" key={item.title}>
                <div className="product-image">
                  <img
                    alt={productAlts[item.image] ?? item.imageAlt}
                    loading="lazy"
                     src={productImages[item.image] ?? "/images/industrial-products.jpg"}
                  />
                </div>
                <div className="product-content">
                  <span className="product-tag">Supply category</span>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-copy">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="fine-print">
            Product selection is based on customer specifications, operating conditions,
            compatibility, and availability. Final supply details are confirmed at quotation stage.
          </p>
        </div>
      </section>

      <section className="section-block section-block--muted">
        <div className="content-wrap">
          <div className="section-header">
            <p className="section-kicker">Recommended OEM product ecosystems</p>
            <h2 className="section-title">
              Recognised manufacturers, identified to your requirement.
            </h2>
            <p className="section-lead">
              We work to source products and components across a range of established industrial
              ecosystems.
            </p>
          </div>
          <div className="brand-grid">
            {brands.map((brand) => (
              <article className="brand-card" key={brand.name}>
                <MediaSlot
                  alt={`${brand.name} products`}
                  className="media-slot--contain"
                  src={brand.image}
                />
                <h3 className="brand-name">{brand.name}</h3>
                <p className="brand-focus">{brand.focus}</p>
              </article>
            ))}
          </div>
          <p className="fine-print">
            Brand names are referenced for product identification only. JOPAR GLOBAL INDUSTRIAL
            SOLUTIONS LTD does not claim authorised-distributor status unless separately confirmed
            in writing. Availability and supplier verification are confirmed for each enquiry.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="content-wrap">
          <div className="rfq-panel">
            <p className="section-kicker">Need help identifying a part?</p>
            <h2>Send the details you have.</h2>
            <p>
              A clear equipment nameplate, manufacturer, part number, model, quantity, or datasheet
              helps our team understand your requirement.
            </p>
            <Link className="section-link" to="/contact">
              Share an enquiry <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>
      <ContactPrompt
        description="Send an RFQ, part number, or equipment specification for sourcing support."
        title="Looking for a specific component?"
      />
    </>
  );
}