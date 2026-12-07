import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";

import logo from "@/assets/jopar-logo.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/company";

const navigation = [
  { label: "Home", to: "/" as const },
  { label: "Company", to: "/company" as const },
  { label: "Products", to: "/products" as const },
  { label: "Industries", to: "/industries" as const },
  { label: "Engineering", to: "/engineering" as const },
  { label: "Contact", to: "/contact" as const },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="header-top-inner">
          <span className="header-top-label">
            Industrial supply • Procurement • Engineering services
          </span>
          <a className="header-phone" href={`tel:${company.phoneHref}`}>
            <Phone aria-hidden="true" size={14} />
            <span>{company.phone}</span>
          </a>
        </div>
      </div>
      <div className="nav-inner">
        <Link aria-label={`${company.name} home`} className="brand-link" to="/">
            <img alt={company.name} className="brand-logo" src="/images/jopar-logo.jpg" />
        </Link>
        <nav aria-label="Main navigation" className="nav-links">
          {navigation.map((item) => (
            <Link
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "is-active" }}
              className="nav-link"
              key={item.to}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button asChild className="header-cta">
          <Link to="/contact">
            Request a quote <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </Button>
        <Button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          size="icon"
          variant="outline"
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      <nav aria-label="Mobile navigation" className={`mobile-nav${menuOpen ? " is-open" : ""}`}>
        {navigation.map((item) => (
          <Link
            activeOptions={{ exact: item.to === "/" }}
            activeProps={{ className: "is-active" }}
            className="nav-link"
            key={item.to}
            onClick={() => setMenuOpen(false)}
            to={item.to}
          >
            {item.label}
          </Link>
        ))}
        <Button asChild className="header-cta">
          <Link onClick={() => setMenuOpen(false)} to="/contact">
            Request a quote <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </Button>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-wrap">
        <div className="footer-grid">
          <div>
            <Link aria-label={`${company.name} home`} className="brand-link" to="/">
               <img alt={company.name} className="footer-brand-logo" src="/images/jopar-logo.jpg" />
            </Link>
            <p className="footer-tagline">
              A dependable supply and engineering partner for industrial operations, infrastructure,
              and maintenance teams.
            </p>
          </div>
          <div>
            <h2 className="footer-title">Explore</h2>
            <nav aria-label="Footer navigation" className="footer-links">
              {navigation.slice(1).map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h2 className="footer-title">Contact</h2>
            <div className="footer-contact">
              <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
              <a href={`mailto:${company.emails[0]?.address ?? "info@joparglobal.com.ng"}`}>
                {company.emails[0]?.address ?? "info@joparglobal.com.ng"}
              </a>
              <a href={company.mapUrl} rel="noreferrer" target="_blank">
                Lagos, Nigeria
              </a>
            </div>
          </div>
          <div>
            <h2 className="footer-title">Office</h2>
            <div className="footer-contact">
              <address>{company.address}</address>
              <a href={`https://${company.website}`} rel="noreferrer" target="_blank">
                {company.website}
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {company.name}
          </p>
          <p>Industrial supply • Procurement • Engineering services</p>
        </div>
      </div>
    </footer>
  );
}
