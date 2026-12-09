import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { o as industries } from "./company-BRLw9hfD.mjs";
import { C as Building2, _ as Fuel, a as Truck, b as Cog, i as Waves, m as HardHat, o as Ship, t as Zap, v as FlaskConical, y as Factory } from "../_libs/lucide-react.mjs";
import { n as MediaSlot, r as PageIntro, t as ContactPrompt } from "./SiteElements-Sc-MqLDM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/industries-Dl2pPj0j.js
var import_jsx_runtime = require_jsx_runtime();
var industryIcons = [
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
	Building2
];
function IndustriesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			description: "Industrial supply, procurement, and engineering support for organisations operating across critical sectors.",
			eyebrow: "Industries & project environments",
			title: "Supporting diverse industries."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-block",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "content-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "industry-feature",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "industry-feature-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-kicker",
								children: "Sectors we support"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "For the work behind every operation." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "From production and utilities to infrastructure and marine environments, we coordinate supply and technical support around the needs of each enquiry." })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "industry-feature-media",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							alt: "Illustrative industrial production and marine environments",
							fetchPriority: "high",
							src: "/images/industry-environments.jpg"
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "fine-print",
					children: "Illustrative industry imagery; not a representation of completed JOPAR projects."
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-block section-block--muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "content-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-header",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-kicker",
							children: "Operating environments"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "section-title",
							children: "Requirements vary. The details matter."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-lead",
							children: "Product selection and sourcing are considered against the customer’s specification, operating conditions, and availability."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "industry-grid",
					children: industries.map((industry, index) => {
						const Icon = industryIcons[index] ?? Factory;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "industry-card industry-card--media",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaSlot, {
								alt: industry.imageAlt,
								src: industry.image
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "industry-card-body",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									"aria-hidden": "true",
									size: 20
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: industry.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: industry.description })] })]
							})]
						}, industry.title);
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactPrompt, {
			description: "Tell us which equipment, project, or plant requirement your team is working on.",
			title: "Let’s discuss your operating environment."
		})
	] });
}
//#endregion
export { IndustriesPage as component };
