import { ArrowRight, Image as ImageIcon, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { company } from "@/lib/company";

export function PageIntro({
  eyebrow,
  title,
  description,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  dark?: boolean;
}) {
  return (
    <section className={`page-intro${dark ? " page-intro--dark" : ""}`}>
      <div className="content-wrap">
        <p className="section-kicker">{eyebrow}</p>
        <h1 className="page-title">{title}</h1>
        <p className="page-lead">{description}</p>
      </div>
    </section>
  );
}

export function ContactPrompt({
  title = "Let’s keep your operations moving.",
  description = "Share your part number, specification, or project requirement with our team.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="cta-band">
      <div className="content-wrap cta-inner">
        <div className="cta-copy">
          <p className="section-kicker">Talk to JOPAR</p>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="action-row">
          <Button asChild className="hero-primary">
            <Link to="/contact">
              Send an enquiry <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </Button>
          <Button asChild className="hero-secondary">
            <a href={`tel:${company.phoneHref}`}>
              <Phone aria-hidden="true" size={16} /> Call {company.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

/**
 * Image area with a built-in placeholder.
 * - Pass a `src` to show the photo.
 * - Leave `src` empty (or if the file is missing) and a neutral placeholder is shown instead.
 */
export function MediaSlot({
  src,
  alt,
  className = "",
}: {
  src?: string | undefined;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`media-slot ${className}`.trim()}>
      <span aria-hidden="true" className="media-slot-placeholder">
        <ImageIcon size={26} strokeWidth={1.5} />
      </span>
      {src ? (
        <img
          alt={alt}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
          src={src}
        />
      ) : null}
    </div>
  );
}