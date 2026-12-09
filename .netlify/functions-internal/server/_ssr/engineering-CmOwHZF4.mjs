import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as capabilityMedia, r as capabilities } from "./company-BRLw9hfD.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as ArrowRight, c as Settings2, r as Wrench, x as CircleCheck } from "../_libs/lucide-react.mjs";
import { n as MediaSlot, r as PageIntro, t as ContactPrompt } from "./SiteElements-Sc-MqLDM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/engineering-CmOwHZF4.js
var import_jsx_runtime = require_jsx_runtime();
function EngineeringPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			dark: true,
			description: "Practical technical support for industrial operations and maintenance teams.",
			eyebrow: "Engineering capability",
			title: "Technical support grounded in the application."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-block",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "content-wrap split-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "split-media",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						alt: "Illustrative electrical inspection and maintenance work at a control panel",
						loading: "lazy",
						src: "/images/electrical-team.jpg"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "split-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-kicker",
							children: "Engineering in action"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "section-title",
							children: "Support for equipment, applications, and maintenance needs."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We help teams identify suitable products, coordinate replacement options, and work through technical requirements for operational and project needs." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "check-list",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									"aria-hidden": "true",
									size: 18
								}), "Product identification and specification matching"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									"aria-hidden": "true",
									size: 18
								}), "Replacement guidance for equipment and components"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									"aria-hidden": "true",
									size: 18
								}), "Procurement coordination for maintenance and projects"] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "fine-print",
							children: "Illustrative industrial engineering imagery for corporate presentation."
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-block section-block--muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "content-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-header",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-kicker",
							children: "Engineering support"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "section-title",
							children: "Practical capabilities for industrial teams."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "capability-grid",
						children: capabilities.map((capability, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "capability-card capability-card--media",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaSlot, {
								alt: capabilityMedia[index]?.imageAlt ?? capability,
								src: capabilityMedia[index]?.image
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "capability-card-body",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "capability-icon",
									children: index % 2 === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { "aria-hidden": "true" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "card-title",
									children: capability
								})]
							})]
						}, capability))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "fine-print",
						children: "Specific scope, product compatibility, availability, and delivery details are confirmed for each enquiry."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						className: "section-link",
						to: "/contact",
						children: ["Discuss an engineering requirement ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							"aria-hidden": "true",
							size: 16
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactPrompt, {
			description: "Share a specification, equipment make and model, or maintenance requirement with our team.",
			title: "What does your operation need?"
		})
	] });
}
//#endregion
export { EngineeringPage as component };
