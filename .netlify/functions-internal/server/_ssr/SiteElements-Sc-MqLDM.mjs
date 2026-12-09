import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as company, t as Button } from "./company-BRLw9hfD.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as ArrowRight, l as Phone, p as Image } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SiteElements-Sc-MqLDM.js
var import_jsx_runtime = require_jsx_runtime();
function PageIntro({ eyebrow, title, description, dark = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: `page-intro${dark ? " page-intro--dark" : ""}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "content-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "section-kicker",
					children: eyebrow
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "page-title",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "page-lead",
					children: description
				})
			]
		})
	});
}
function ContactPrompt({ title = "Let’s keep your operations moving.", description = "Share your part number, specification, or project requirement with our team." }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "cta-band",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "content-wrap cta-inner",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "cta-copy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-kicker",
						children: "Talk to JOPAR"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "action-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "hero-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/contact",
						children: ["Send an enquiry ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							"aria-hidden": "true",
							size: 16
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "hero-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `tel:${company.phoneHref}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
								"aria-hidden": "true",
								size: 16
							}),
							" Call ",
							company.phone
						]
					})
				})]
			})]
		})
	});
}
/**
* Image area with a built-in placeholder.
* - Pass a `src` to show the photo.
* - Leave `src` empty (or if the file is missing) and a neutral placeholder is shown instead.
*/
function MediaSlot({ src, alt, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `media-slot ${className}`.trim(),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			className: "media-slot-placeholder",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
				size: 26,
				strokeWidth: 1.5
			})
		}), src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			alt,
			loading: "lazy",
			onError: (event) => {
				event.currentTarget.style.display = "none";
			},
			src
		}) : null]
	});
}
//#endregion
export { MediaSlot as n, PageIntro as r, ContactPrompt as t };
