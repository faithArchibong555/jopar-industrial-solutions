import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as company, t as Button } from "./company-BRLw9hfD.mjs";
import { d as MapPin, f as Mail, l as Phone, w as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { r as PageIntro } from "./SiteElements-Sc-MqLDM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-BNRGbCPN.js
var import_jsx_runtime = require_jsx_runtime();
var whatsappUrl = `https://wa.me/${company.phoneHref.replace("+", "")}?text=${encodeURIComponent("Hello JOPAR Global, I would like to discuss an industrial supply or engineering requirement.")}`;
function ContactPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		dark: true,
		description: "A direct channel for industrial buyers, suppliers, and project partners.",
		eyebrow: "Corporate enquiries • Procurement • Partnerships",
		title: "Let’s work together."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section-block",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "content-wrap contact-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-header",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-kicker",
						children: "Contact the right team"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "section-title",
						children: "Talk with JOPAR."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-lead",
						children: "We welcome product sourcing requests, RFQs, project requirements, supplier engagement, and technical procurement enquiries."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "contact-list",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "contact-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "contact-row-label",
							children: "Phone & WhatsApp"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "contact-row-value",
							href: `tel:${company.phoneHref}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
									"aria-hidden": "true",
									size: 16
								}),
								" ",
								company.phone
							]
						})]
					}),
					company.emails.map((email) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "contact-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "contact-row-label",
							children: email.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "contact-row-value",
							href: `mailto:${email.address}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									"aria-hidden": "true",
									size: 16
								}),
								" ",
								email.address
							]
						})]
					}, email.address)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "contact-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "contact-row-label",
							children: "Office"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "contact-row-value",
							href: company.mapUrl,
							rel: "noreferrer",
							target: "_blank",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
									"aria-hidden": "true",
									size: 16
								}),
								" ",
								company.address
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "contact-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "contact-row-label",
							children: "Website"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "contact-row-value",
							href: `https://${company.website}`,
							rel: "noreferrer",
							target: "_blank",
							children: [
								company.website,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
									"aria-hidden": "true",
									size: 15
								})
							]
						})]
					})
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "rfq-panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-kicker",
						children: "Help us respond to your RFQ faster"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Include the details you have." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Share the item description, manufacturer, part number or model, technical specification, quantity, delivery location, and required delivery date. Datasheets or clear equipment nameplate photos are helpful where available." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "plain-list",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Requests for quotation and tender enquiries" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "OEM parts, electrical spares, and equipment sourcing" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Bills of materials and specification matching" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Supplier registration and business partnerships" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "action-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "hero-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `mailto:sales@joparglobal.com?subject=${encodeURIComponent("Industrial RFQ / Supply Enquiry")}`,
								children: ["Email sales ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									"aria-hidden": "true",
									size: 16
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: whatsappUrl,
								rel: "noreferrer",
								target: "_blank",
								children: ["WhatsApp ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
									"aria-hidden": "true",
									size: 16
								})]
							})
						})]
					})
				]
			})]
		})
	})] });
}
//#endregion
export { ContactPage as component };
