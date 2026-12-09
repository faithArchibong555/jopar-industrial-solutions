import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { a as company, t as Button } from "./company-BRLw9hfD.mjs";
import { _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useRouter, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as Phone, n as X, u as Menu, w as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Dc3VQY3M.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-6X4me8LY.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
var navigation = [
	{
		label: "Home",
		to: "/"
	},
	{
		label: "Company",
		to: "/company"
	},
	{
		label: "Products",
		to: "/products"
	},
	{
		label: "Industries",
		to: "/industries"
	},
	{
		label: "Engineering",
		to: "/engineering"
	},
	{
		label: "Contact",
		to: "/contact"
	}
];
function SiteHeader() {
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	(0, import_react.useEffect)(() => {
		setMenuOpen(false);
	}, [pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "site-header",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "header-top",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "header-top-inner",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "header-top-label",
						children: "Industrial supply • Procurement • Engineering services"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "header-phone",
						href: `tel:${company.phoneHref}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
							"aria-hidden": "true",
							size: 14
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: company.phone })]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "nav-inner",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						"aria-label": `${company.name} home`,
						className: "brand-link",
						to: "/",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							alt: company.name,
							className: "brand-logo",
							src: "/images/jopar-logo.jpg"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "Main navigation",
						className: "nav-links",
						children: navigation.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							activeOptions: { exact: item.to === "/" },
							activeProps: { className: "is-active" },
							className: "nav-link",
							to: item.to,
							children: item.label
						}, item.to))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "header-cta",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/contact",
							children: ["Request a quote ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
								"aria-hidden": "true",
								size: 16
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						"aria-expanded": menuOpen,
						"aria-label": menuOpen ? "Close navigation menu" : "Open navigation menu",
						className: "menu-toggle",
						onClick: () => setMenuOpen((open) => !open),
						size: "icon",
						variant: "outline",
						children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { "aria-hidden": "true" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				"aria-label": "Mobile navigation",
				className: `mobile-nav${menuOpen ? " is-open" : ""}`,
				children: [navigation.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					activeOptions: { exact: item.to === "/" },
					activeProps: { className: "is-active" },
					className: "nav-link",
					onClick: () => setMenuOpen(false),
					to: item.to,
					children: item.label
				}, item.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "header-cta",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						onClick: () => setMenuOpen(false),
						to: "/contact",
						children: ["Request a quote ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
							"aria-hidden": "true",
							size: 16
						})]
					})
				})]
			})
		]
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "site-footer",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "content-wrap",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "footer-grid",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						"aria-label": `${company.name} home`,
						className: "brand-link",
						to: "/",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							alt: company.name,
							className: "footer-brand-logo",
							src: "/images/jopar-logo.jpg"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "footer-tagline",
						children: "A dependable supply and engineering partner for industrial operations, infrastructure, and maintenance teams."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "footer-title",
						children: "Explore"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "Footer navigation",
						className: "footer-links",
						children: navigation.slice(1).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							children: item.label
						}, item.to))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "footer-title",
						children: "Contact"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "footer-contact",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `tel:${company.phoneHref}`,
								children: company.phone
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `mailto:${company.emails[0]?.address ?? "info@joparglobal.com"}`,
								children: company.emails[0]?.address ?? "info@joparglobal.com"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: company.mapUrl,
								rel: "noreferrer",
								target: "_blank",
								children: "Lagos, Nigeria"
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "footer-title",
						children: "Office"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "footer-contact",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("address", { children: company.address }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `https://${company.website}`,
							rel: "noreferrer",
							target: "_blank",
							children: company.website
						})]
					})] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "footer-bottom",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" ",
					company.name
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Industrial supply • Procurement • Engineering services" })]
			})]
		})
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => {
							router.invalidate();
							reset();
						},
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							children: "Go home"
						})
					})]
				})
			]
		})
	});
}
var Route$6 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "JOPAR Global Industrial Solutions" },
			{
				name: "description",
				content: "Industrial electrical supply, procurement, and engineering support for operations across Nigeria."
			},
			{
				name: "author",
				content: "JOPAR Global Industrial Solutions Ltd"
			},
			{
				property: "og:title",
				content: "JOPAR Global Industrial Solutions"
			},
			{
				property: "og:description",
				content: "Industrial electrical supply, procurement, and engineering support for operations across Nigeria."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$6.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-frame",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "skip-link",
					href: "#main",
					children: "Skip to content"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "site-main",
					id: "main",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
			]
		})
	});
}
var $$splitComponentImporter$5 = () => import("./routes-BcpiVXLz.mjs");
var Route$5 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Industrial Supply & Engineering Support | JOPAR Global" },
		{
			name: "description",
			content: "JOPAR Global supports Nigerian industrial operations with electrical spares, procurement, equipment sourcing, and practical engineering support."
		},
		{
			property: "og:title",
			content: "Industrial Supply & Engineering Support | JOPAR Global"
		},
		{
			property: "og:description",
			content: "A dependable supply and engineering partner for industrial operations, infrastructure, and maintenance teams in Nigeria."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./company-CfRpJnV8.mjs");
var Route$4 = createFileRoute("/company")({
	head: () => ({ meta: [
		{ title: "Industries We Support | JOPAR Global" },
		{
			name: "description",
			content: "JOPAR Global provides industrial supply, procurement, and engineering support across energy, manufacturing, marine, utilities, infrastructure, and more."
		},
		{
			property: "og:title",
			content: "Industries We Support | JOPAR Global"
		},
		{
			property: "og:description",
			content: "Industrial procurement and engineering support for diverse operating environments and maintenance teams."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./contact-BNRGbCPN.mjs");
var Route$3 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Contact & RFQ Enquiries | JOPAR Global" },
		{
			name: "description",
			content: "Contact JOPAR Global for industrial RFQs, OEM parts sourcing, project requirements, procurement support, and technical enquiries."
		},
		{
			property: "og:title",
			content: "Contact & RFQ Enquiries | JOPAR Global"
		},
		{
			property: "og:description",
			content: "Reach the JOPAR Global team for industrial supply, procurement, engineering support, and business partnerships."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./engineering-CmOwHZF4.mjs");
var Route$2 = createFileRoute("/engineering")({
	head: () => ({ meta: [
		{ title: "Engineering Support & Services | JOPAR Global" },
		{
			name: "description",
			content: "Explore JOPAR Global’s engineering support for electrical inspection, control panels, troubleshooting, motors, pumps, automation, and instrumentation."
		},
		{
			property: "og:title",
			content: "Engineering Support & Services | JOPAR Global"
		},
		{
			property: "og:description",
			content: "Practical technical support for industrial operations, plant maintenance, equipment sourcing, and replacement guidance."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./industries-Dl2pPj0j.mjs");
var Route$1 = createFileRoute("/industries")({
	head: () => ({ meta: [
		{ title: "Industries We Support | JOPAR Global" },
		{
			name: "description",
			content: "JOPAR Global provides industrial supply, procurement, and engineering support across energy, manufacturing, marine, utilities, infrastructure, and more."
		},
		{
			property: "og:title",
			content: "Industries We Support | JOPAR Global"
		},
		{
			property: "og:description",
			content: "Industrial procurement and engineering support for diverse operating environments and maintenance teams."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./products-DASjYhtM.mjs");
var Route = createFileRoute("/products")({
	head: () => ({ meta: [
		{ title: "Industrial Products & OEM Sourcing | JOPAR Global" },
		{
			name: "description",
			content: "Explore industrial electrical, automation, motor, pump, instrumentation, and maintenance-spares sourcing through JOPAR Global."
		},
		{
			property: "og:title",
			content: "Industrial Products & OEM Sourcing | JOPAR Global"
		},
		{
			property: "og:description",
			content: "Product identification and sourcing support across industrial electrical, automation, instrumentation, and mechanical equipment."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$5.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$6
	}),
	CompanyRoute: Route$4.update({
		id: "/company",
		path: "/company",
		getParentRoute: () => Route$6
	}),
	ContactRoute: Route$3.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$6
	}),
	EngineeringRoute: Route$2.update({
		id: "/engineering",
		path: "/engineering",
		getParentRoute: () => Route$6
	}),
	IndustriesRoute: Route$1.update({
		id: "/industries",
		path: "/industries",
		getParentRoute: () => Route$6
	}),
	ProductsRoute: Route.update({
		id: "/products",
		path: "/products",
		getParentRoute: () => Route$6
	})
};
var routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
