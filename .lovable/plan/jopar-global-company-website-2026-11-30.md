# JOPAR Global company website

## Goal
Build a polished, mobile-friendly corporate website that helps industrial buyers, maintenance teams, suppliers, and project partners understand JOPAR’s services and contact the right team.

## Scope
- Create a shared company header and footer, plus dedicated pages for Home, Company, Products, Industries, Engineering, and Contact.
- Present the supplied company profile, supply categories, OEM ecosystems, supported sectors, engineering capabilities, and enquiry guidance without inventing certifications, completed projects, or authorised-distributor claims.
- Use the supplied logo and brochure photography; identify illustrative imagery where appropriate.
- Make phone, email, and WhatsApp contact actions directly usable. Use the supplied current contact list and Lagos address.
- Give each page distinct title, description, Open Graph title/description/type, and Twitter card metadata.
- Define the visual system in the global stylesheet and verify desktop/mobile navigation, page content, and contact links.

## Technical details
- Keep the home page at `/`; use TanStack file routes for each shareable content page and a shared shell around the router outlet.
- Use brochure-derived assets and semantic design tokens; no database or enquiry-submission backend is included.
- Add a small regression test for the key route set and run it after implementation.