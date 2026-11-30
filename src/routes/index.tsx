import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Cable,
  CheckCircle2,
  Cog,
  Factory,
  Gauge,
  Handshake,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import teamImage from "@/assets/electrical-team.jpg.asset.json";
import heroImage from "@/assets/industrial-products.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { ContactPrompt } from "@/components/site/SiteElements";
import { capabilities, industries, productCategories, services } from "@/lib/company";

const serviceIcons = [Cable, Handshake, Wrench, Cog];
const supplyIcons = [ShieldCheck, Cog, Gauge];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Industrial Supply & Engineering Support | JOPAR Global" },
      {
        name: "description",
        content:
          "JOPAR Global supports Nigerian industrial operations with electrical spares, procurement, equipment sourcing, and practical engineering support.",
      },
      { property: "og:title", content: "Industrial Supply & Engineering Support | JOPAR Global" },
      {
        property: "og:description",
        content:
          "A dependable supply and engineering partner for industrial operations, infrastructure, and maintenance teams in Nigeria.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <section className="home-hero">
        <img
          alt="Industrial electrical equipment, drives, and components in a supply warehouse"
          className="home-hero-media"
          src={heroImage.url}
        />
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">JOPAR Global • Nigeria</p>
            <h1 className="hero-title">
              Industrial supply.
              <br />
              Engineering support.
              <br />
              <em>Reliable procurement.</em>
            </h1>
            <p className="hero-description">
              A dependable supply and engineering partner for industrial operations, infrastructure,
              and maintenance teams.
            </p>
            <div className="hero-actions">
              <Button asChild className="hero-primary">
                <Link to="/contact">
                  Discuss your requirement <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </Button>
              <Button asChild className="hero-secondary">
                <Link to="/products">Explore supply categories</Link>
              </Button>
            </div>
            <div className="hero-tags" aria-label="Core services">
              <span>
                <CheckCircle2 aria-hidden="true" size={16} />
                Electrical spares
              </span>
              <span>
                <CheckCircle2 aria-hidden="true" size={16} />
                Procurement
              </span>
              <span>
                <CheckCircle2 aria-hidden="true" size={16} />
                Engineering services
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="intro-band">
        <div className="content-wrap intro-grid">
          <div>
            <p className="section-kicker">Industrial support, coordinated</p>
            <h2 className="intro-title">From product enquiry to practical supply.</h2>
          </div>
          <p className="intro-text">
            We help businesses and technical teams identify suitable products, respond to
            specifications, and coordinate procurement with clear communication from enquiry through
            delivery.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="content-wrap">
          <div className="section-header">
            <p className="section-kicker">What we do</p>
            <h2 className="section-title">One partner for supply and engineering support.</h2>
            <p className="section-lead">
              Responsive support across electrical supply, sourcing, equipment, and application-led
              engineering coordination.
            </p>
          </div>
          <div className="service-grid">
            {services.map((item, index) => {
              const Icon = serviceIcons[index] ?? Wrench;
              return (
                <article className="service-card" key={item.title}>
                  <span className="service-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-copy">{item.description}</p>
                </article>
              );
            })}
          </div>
          <Link className="section-link" to="/company">
            About JOPAR <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>

      <section className="section-block section-block--muted">
        <div className="content-wrap split-section">
          <div className="split-media">
            <img
              alt="Technicians inspecting an industrial electrical control cabinet"
              loading="lazy"
              src={teamImage.url}
            />
          </div>
          <div className="split-copy">
            <p className="section-kicker">Supply • Procurement • Engineering</p>
            <h2 className="section-title">The right detail makes the difference.</h2>
            <p>
              Product selection starts with the application. We work from customer specifications,
              operating conditions, compatibility, and availability to help identify fit-for-purpose
              supply options.
            </p>
            <ul className="check-list">
              {capabilities.slice(0, 4).map((capability) => (
                <li key={capability}>
                  <CheckCircle2 aria-hidden="true" size={18} />
                  {capability}
                </li>
              ))}
            </ul>
            <Link className="section-link" to="/engineering">
              Explore engineering support <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="content-wrap">
          <div className="section-header">
            <p className="section-kicker">Product categories</p>
            <h2 className="section-title">Sourcing for plant, project, and maintenance needs.</h2>
            <p className="section-lead">
              Tell us what you need by part number, equipment make and model, or technical
              specification.
            </p>
          </div>
          <div className="service-grid">
            {productCategories.slice(0, 3).map((item, index) => {
              const Icon = supplyIcons[index] ?? Cable;
              return (
                <article className="service-card" key={item.title}>
                  <span className="service-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-copy">{item.description}</p>
                </article>
              );
            })}
          </div>
          <Link className="section-link" to="/products">
            View products and brands <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>

      <section className="section-block section-block--muted">
        <div className="content-wrap">
          <div className="section-header">
            <p className="section-kicker">Industries we support</p>
            <h2 className="section-title">Supply support across diverse operating environments.</h2>
          </div>
          <div className="industry-grid">
            {industries.slice(0, 6).map((industry, index) => {
              const Icon = [Factory, Cog, Gauge, ShieldCheck, Wrench, Cable][index] ?? Factory;
              return (
                <article className="industry-card" key={industry.title}>
                  <Icon aria-hidden="true" size={19} />
                  <div>
                    <h3>{industry.title}</h3>
                    <p>{industry.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <Link className="section-link" to="/industries">
            See industries <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>

      <ContactPrompt
        description="Send an RFQ, equipment nameplate, bill of materials, or project requirement to our team."
        title="Let’s keep your operations moving."
      />
    </>
  );
}
