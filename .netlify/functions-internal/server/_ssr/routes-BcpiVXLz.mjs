import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { c as services, o as industries, r as capabilities, s as productCategories, t as Button } from "./company-BRLw9hfD.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Cable, T as ArrowRight, b as Cog, g as Gauge, h as Handshake, r as Wrench, s as ShieldCheck, x as CircleCheck, y as Factory } from "../_libs/lucide-react.mjs";
import { n as MediaSlot, t as ContactPrompt } from "./SiteElements-Sc-MqLDM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BcpiVXLz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var serviceIcons = [
	Cable,
	Handshake,
	Wrench,
	Cog
];
var supplyIcons = [
	ShieldCheck,
	Cog,
	Gauge
];
function HomePage() {
	const heroRef = (0, import_react.useRef)(null);
	const videoRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const section = heroRef.current;
		const video = videoRef.current;
		if (!section || !video) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			video.pause();
			return;
		}
		let rafId = 0;
		let scrubbing = false;
		const playAmbient = () => {
			if (video.paused) video.play().catch(() => {});
		};
		const syncToScroll = () => {
			rafId = 0;
			const rect = section.getBoundingClientRect();
			const height = rect.height || 1;
			const progress = Math.min(1, Math.max(0, -rect.top / height));
			section.style.setProperty("--hero-progress", progress.toFixed(4));
			if (window.scrollY <= 4) {
				if (scrubbing) {
					scrubbing = false;
					playAmbient();
				}
				return;
			}
			scrubbing = true;
			if (!video.paused) video.pause();
			if (Number.isFinite(video.duration) && video.duration > 0) {
				const targetTime = progress * Math.max(0, video.duration - .05);
				if (Math.abs(video.currentTime - targetTime) > .04) video.currentTime = targetTime;
			}
		};
		const onScroll = () => {
			if (rafId === 0) rafId = window.requestAnimationFrame(syncToScroll);
		};
		playAmbient();
		syncToScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });
		video.addEventListener("loadedmetadata", syncToScroll);
		return () => {
			if (rafId !== 0) window.cancelAnimationFrame(rafId);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			video.removeEventListener("loadedmetadata", syncToScroll);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "home-hero",
			ref: heroRef,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				"aria-hidden": "true",
				className: "home-hero-media",
				loop: true,
				muted: true,
				playsInline: true,
				poster: "/images/industrial-products.jpg",
				preload: "auto",
				ref: videoRef,
				src: "/videos/jopar-hero-motion.mp4"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hero-content",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow hero-eyebrow",
							children: "JOPAR Global • Nigeria"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "hero-title",
							children: [
								"Industrial supply.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Engineering support.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Reliable procurement." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hero-description",
							children: "A dependable supply and engineering partner for industrial operations, infrastructure, and maintenance teams."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "hero-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/contact",
									children: ["Discuss your requirement ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										"aria-hidden": "true",
										size: 17
									})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "hero-secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/products",
									children: "Explore supply categories"
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-tags",
							"aria-label": "Core services",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									"aria-hidden": "true",
									size: 16
								}), "Electrical spares"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									"aria-hidden": "true",
									size: 16
								}), "Procurement"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									"aria-hidden": "true",
									size: 16
								}), "Engineering services"] })
							]
						})
					]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "intro-band",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "content-wrap intro-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "section-kicker",
					children: "Industrial support, coordinated"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "intro-title",
					children: "From product enquiry to practical supply."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "intro-text",
					children: "We help businesses and technical teams identify suitable products, respond to specifications, and coordinate procurement with clear communication from enquiry through delivery."
				})]
			})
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
								children: "What we do"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "section-title",
								children: "One partner for supply and engineering support."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-lead",
								children: "Responsive support across electrical supply, sourcing, equipment, and application-led engineering coordination."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "service-grid",
						children: services.map((item, index) => {
							const Icon = serviceIcons[index] ?? Wrench;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "service-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "service-icon",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { "aria-hidden": "true" })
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
							}, item.title);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						className: "section-link",
						to: "/company",
						children: ["About JOPAR ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							"aria-hidden": "true",
							size: 16
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-block section-block--muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "content-wrap split-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "split-media",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						alt: "Technicians inspecting an industrial electrical control cabinet",
						loading: "lazy",
						src: "/images/electrical-team.jpg"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "split-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-kicker",
							children: "Supply • Procurement • Engineering"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "section-title",
							children: "The right detail makes the difference."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Product selection starts with the application. We work from customer specifications, operating conditions, compatibility, and availability to help identify fit-for-purpose supply options." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "check-list",
							children: capabilities.slice(0, 4).map((capability) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
								"aria-hidden": "true",
								size: 18
							}), capability] }, capability))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "section-link",
							to: "/engineering",
							children: ["Explore engineering support ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								"aria-hidden": "true",
								size: 16
							})]
						})
					]
				})]
			})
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
								children: "Product categories"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "section-title",
								children: "Sourcing for plant, project, and maintenance needs."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-lead",
								children: "Tell us what you need by part number, equipment make and model, or technical specification."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "service-grid",
						children: productCategories.slice(0, 3).map((item, index) => {
							const Icon = supplyIcons[index] ?? Cable;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "service-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "service-icon",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { "aria-hidden": "true" })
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
							}, item.title);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						className: "section-link",
						to: "/products",
						children: ["View products and brands ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							"aria-hidden": "true",
							size: 16
						})]
					})
				]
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
							children: "Industries we support"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "section-title",
							children: "Supply support across diverse operating environments."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "industry-grid",
						children: industries.slice(0, 6).map((industry, index) => {
							const Icon = [
								Factory,
								Cog,
								Gauge,
								ShieldCheck,
								Wrench,
								Cable
							][index] ?? Factory;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "industry-card industry-card--media",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaSlot, {
									alt: industry.imageAlt,
									src: industry.image
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "industry-card-body",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										"aria-hidden": "true",
										size: 19
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: industry.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: industry.description })] })]
								})]
							}, industry.title);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						className: "section-link",
						to: "/industries",
						children: ["See industries ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							"aria-hidden": "true",
							size: 16
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactPrompt, {
			description: "Send an RFQ, equipment nameplate, bill of materials, or project requirement to our team.",
			title: "Let’s keep your operations moving."
		})
	] });
}
//#endregion
export { HomePage as component };
