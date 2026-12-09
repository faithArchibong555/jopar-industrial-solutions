import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as brands, s as productCategories } from "./company-BRLw9hfD.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as ArrowRight } from "../_libs/lucide-react.mjs";
import { n as MediaSlot, r as PageIntro, t as ContactPrompt } from "./SiteElements-Sc-MqLDM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/products-DASjYhtM.js
var import_jsx_runtime = require_jsx_runtime();
var productImages = {
	"control-panel": "/images/control-panel.jpg",
	"industrial-pump": "/images/industrial-pump.jpg",
	"industrial-drive": "/images/industrial-drive.jpg",
	"industrial-products": "/images/industrial-products.jpg",
	"industrial-sensor": "/images/industrial-sensor.jpg",
	"test-instruments": "/images/test-instruments.jpg"
};
var productAlts = { "industrial-pump": "Industrial pump and motor" };
function ProductsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			dark: true,
			description: "Industrial electrical, automation, instrumentation, and mechanical equipment sourcing, subject to specification and availability.",
			eyebrow: "Products & supply categories",
			title: "The components that keep operations moving."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-block",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "content-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-header",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-kicker",
								children: "Supply categories"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "section-title",
								children: "Sourcing matched to the equipment and application."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-lead",
								children: "Share a manufacturer, model, part number, or technical specification and we can coordinate product identification and sourcing support."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "product-grid",
						children: productCategories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "product-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "product-image",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									alt: productAlts[item.image] ?? item.imageAlt,
									loading: "lazy",
									src: productImages[item.image] ?? "/images/industrial-products.jpg"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "product-content",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "product-tag",
										children: "Supply category"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "card-title",
										children: item.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "card-copy",
										children: item.description
									})
								]
							})]
						}, item.title))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "fine-print",
						children: "Product selection is based on customer specifications, operating conditions, compatibility, and availability. Final supply details are confirmed at quotation stage."
					})
				]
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
							children: "Recommended OEM product ecosystems"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "section-title",
							children: "Recognised manufacturers, identified to your requirement."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-lead",
							children: "We work to source products and components across a range of established industrial ecosystems."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "brand-grid",
					children: brands.map((brand) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "brand-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaSlot, {
								alt: brand.name,
								className: "media-slot--contain",
								src: brand.image
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "brand-name",
								children: brand.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "brand-focus",
								children: brand.focus
							})
						]
					}, brand.name))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-block",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "content-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rfq-panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-kicker",
							children: "Need help identifying a part?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Send the details you have." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A clear equipment nameplate, manufacturer, part number, model, quantity, or datasheet helps our team understand your requirement." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "section-link",
							to: "/contact",
							children: ["Share an enquiry ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								"aria-hidden": "true",
								size: 16
							})]
						})
					]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactPrompt, {
			description: "Send an RFQ, part number, or equipment specification for sourcing support.",
			title: "Looking for a specific component?"
		})
	] });
}
//#endregion
export { ProductsPage as component };
