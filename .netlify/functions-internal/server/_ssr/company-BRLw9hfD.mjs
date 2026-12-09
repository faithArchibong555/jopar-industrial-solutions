import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/company-BRLw9hfD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var company = {
	name: "JOPAR GLOBAL INDUSTRIAL SOLUTIONS LTD",
	shortName: "JOPAR GLOBAL",
	phone: "+234 705 454 8315",
	phoneHref: "+2347054548315",
	website: "www.joparglobal.com",
	address: "Unit 1 Diamond16 De Avocado Luxury Apartment, Abijo GRA, Ibeju-Lekki, Lagos State, Nigeria",
	mapUrl: "https://maps.google.com/?q=Unit+1+Diamond16+De+Avocado+Luxury+Apartment,+Abijo+GRA,+Ibeju-Lekki,+Lagos+State,+Nigeria",
	emails: [
		{
			label: "General enquiries",
			address: "info@joparglobal.com"
		},
		{
			label: "Sales & customer orders",
			address: "sales@joparglobal.com"
		},
		{
			label: "Administration",
			address: "admin@joparglobal.com"
		},
		{
			label: "Director’s office",
			address: "julius@joparglobal.com"
		}
	]
};
var services = [
	{
		title: "Industrial electrical supply",
		description: "Electrical and automation components, control gear, instrumentation, and maintenance spares."
	},
	{
		title: "Procurement & sourcing",
		description: "Product identification, supplier engagement, quotations, and sourcing for projects and maintenance."
	},
	{
		title: "Engineering services",
		description: "Technical support, application assistance, equipment replacement guidance, and engineering coordination."
	},
	{
		title: "Industrial equipment",
		description: "Motors, pumps, drives, sensors, control equipment, and associated accessories."
	}
];
var productCategories = [
	{
		title: "Electrical protection & distribution",
		description: "Circuit breakers, contactors, overload relays, isolators, distribution accessories, and panel components.",
		image: "control-panel",
		imageAlt: "Industrial electrical control cabinet and panel components"
	},
	{
		title: "Motors, pumps & drives",
		description: "Industrial electric motors, pump systems, drive equipment, replacement parts, and accessories.",
		image: "industrial-pump",
		imageAlt: "Industrial centrifugal pump and motor assembly"
	},
	{
		title: "Automation & control",
		description: "PLC hardware, HMI interfaces, variable frequency drives, soft starters, and control accessories.",
		image: "industrial-drive",
		imageAlt: "Industrial variable frequency drive and automation equipment"
	},
	{
		title: "Cables & connection accessories",
		description: "Industrial cables, cable glands, terminals, connectors, wiring accessories, and installation materials.",
		image: "industrial-products",
		imageAlt: "Industrial electrical products and components"
	},
	{
		title: "Instrumentation & sensors",
		description: "Pressure, temperature, level, and flow instruments; proximity sensors and process accessories.",
		image: "industrial-sensor",
		imageAlt: "Industrial sensor for equipment and process monitoring"
	},
	{
		title: "Maintenance & replacement spares",
		description: "Electrical and electromechanical spares identified by make, model, part number, or specification.",
		image: "test-instruments",
		imageAlt: "Electrical test and measurement instruments"
	}
];
var brands = [
	{
		name: "Bearings",
		focus: "Deep groove, angular contact, roller, needle, thrust, and pillow-block bearings for rotating equipment.",
		image: "/images/oem-bearings.jpg"
	},
	{
		name: "Specialised Pumps",
		focus: "Chemical process, dosing and metering, peristaltic, magnetic drive, and vacuum pumps.",
		image: "/images/oem-specialised-pumps.jpg"
	},
	{
		name: "Submersible Pumps",
		focus: "Borehole, well, sewage, drainage, slurry, and stainless steel submersible pumps.",
		image: "/images/oem-submersible-pumps.jpg"
	},
	{
		name: "Industrial Pumps",
		focus: "Centrifugal, multistage, split-case, diaphragm, gear, lobe, screw, and fire fighting pumps.",
		image: "/images/oem-industrial-pumps.jpg"
	},
	{
		name: "Conveyors and Material Handling Systems",
		focus: "Belt, roller, chain, and screw conveyors, bucket elevators, rollers, and belts and spares.",
		image: "/images/oem-conveyors-material-handling.jpg"
	},
	{
		name: "Pulleys, Sheaves and Transmission Components",
		focus: "V-belt, timing, and flat pulleys, sheaves, taper lock bushes, sprockets, drive belts, couplings, and hubs.",
		image: "/images/oem-pulleys-transmission.jpg"
	},
	{
		name: "Industrial Cables and Accessories",
		focus: "Industrial cables, cable glands, cable trays, junction boxes, and wiring accessories.",
		image: "/images/oem-industrial-cables.jpg"
	},
	{
		name: "PLC, Sensors and Automation",
		focus: "PLC hardware, HMI panels, industrial sensors, and automation accessories.",
		image: "/images/oem-plc-sensors-automation.jpg"
	},
	{
		name: "Instrumentation and Fluke Meters",
		focus: "Electrical test and measurement instruments, thermal imagers, and process instrumentation.",
		image: "/images/oem-instrumentation-fluke.jpg"
	},
	{
		name: "Pneumatic and Hydraulic Spares",
		focus: "Air preparation units, cylinders, valves, hydraulic hoses, and power-pack spares.",
		image: "/images/oem-pneumatic-hydraulic.jpg"
	},
	{
		name: "Valves, Pipes and Fittings",
		focus: "Industrial valves, pipes, flanges, and pipe fittings for process and utility systems.",
		image: "/images/oem-valves-pipes-fittings.jpg"
	},
	{
		name: "Industrial Motors and Gearboxes",
		focus: "Industrial electric motors, gearboxes, and associated replacement parts.",
		image: "/images/oem-motors-gearboxes.jpg"
	},
	{
		name: "Grundfos Pumps and Spares",
		focus: "Industrial and commercial pumping systems and replacement components.",
		image: "/images/oem-grundfos.jpg"
	},
	{
		name: "Danfoss Products",
		focus: "Variable frequency drives, power control, and drive accessories.",
		image: "/images/oem-danfoss.jpg"
	},
	{
		name: "ABB Electrical Products",
		focus: "Industrial motors, drives, electrification, and automation products.",
		image: "/images/oem-abb.jpg"
	},
	{
		name: "Siemens Electrical Products",
		focus: "Industrial automation, drives, PLCs, and control systems.",
		image: "/images/oem-siemens.jpg"
	},
	{
		name: "Schneider Electric Products",
		focus: "Electrical distribution, protection, and automation components.",
		image: "/images/oem-schneider-electric.jpg"
	}
];
var industries = [
	{
		title: "Oil, gas & petrochemical",
		description: "Electrical, instrumentation, and rotating-equipment requirements.",
		image: "/images/industry-refinery-petrochemical.jpg",
		imageAlt: "Refinery and petrochemical plant towers lit at dusk"
	},
	{
		title: "Breweries & beverages",
		description: "Bottling, process equipment, and plant maintenance.",
		image: "/images/industry-breweries-beverage.jpg",
		imageAlt: "Bottles on a conveyor line in a brewery"
	},
	{
		title: "Marine & offshore",
		description: "Marine equipment, pumps, motors, and technical supplies.",
		image: "/images/industry-marine-offshore.jpg",
		imageAlt: "Cargo ship alongside port cranes"
	},
	{
		title: "Pharmaceuticals",
		description: "Process utilities, production equipment, and facility systems.",
		image: "/images/industry-pharmaceuticals.jpg",
		imageAlt: "Pharmaceutical production environment"
	},
	{
		title: "Construction & infrastructure",
		description: "Electrical materials, project supplies, and installation needs.",
		image: "/images/industry-construction.jpg",
		imageAlt: "Site workers in front of a building under construction"
	},
	{
		title: "Power & utilities",
		description: "Generation, distribution, and electrical infrastructure.",
		image: "/images/industry-power-utilities.jpg",
		imageAlt: "Power and utilities plant with pipework and cooling equipment"
	},
	{
		title: "Manufacturing & process",
		description: "Production lines, plant maintenance, and operational supply.",
		image: "/images/industry-manufacturing-process.jpg",
		imageAlt: "Technicians working at process equipment in a manufacturing plant"
	},
	{
		title: "Water & dredging",
		description: "Pumps, motors, utilities, and marine civil works.",
		image: "/images/industry-dredging.jpg",
		imageAlt: "Dredger discharging material on open water"
	},
	{
		title: "Mining & quarrying",
		description: "Equipment and replacement parts for processing environments.",
		image: "/images/industry-mining.jpg",
		imageAlt: "Excavator and haul truck at a mine site"
	},
	{
		title: "Cement & bulk materials",
		description: "Plant equipment and bulk-material handling requirements.",
		image: "/images/industry-cement.jpg",
		imageAlt: "Cement plant with silos and rotary kiln"
	},
	{
		title: "Food & chemical processing",
		description: "Process equipment, packaging, and industrial utilities.",
		image: "/images/industry-food-beverages.jpg",
		imageAlt: "Technician inspecting a food and beverage filling line"
	},
	{
		title: "Commercial facilities",
		description: "Building services, power systems, and facility maintenance.",
		image: "/images/industry-commercial-buildings.jpg",
		imageAlt: "Modern commercial office building"
	},
	{
		title: "Power generation plants",
		description: "Generator sets, switchgear, motors, and plant maintenance supply.",
		image: "/images/industry-power-generation.jpg",
		imageAlt: "Large generator and pipework inside a power generation plant"
	},
	{
		title: "Fertiliser plants",
		description: "Process equipment, instrumentation, and rotating-equipment support.",
		image: "/images/industry-fertiliser.jpg",
		imageAlt: "Fertiliser plant process towers and storage tank"
	},
	{
		title: "Chemical processing",
		description: "Process vessels, pumps, instrumentation, and control systems.",
		image: "/images/industry-chemical-processing.jpg",
		imageAlt: "Stainless steel reactors in a chemical processing facility"
	},
	{
		title: "Production lines",
		description: "Automation, control panels, and line maintenance supply.",
		image: "/images/industry-production-lines.jpg",
		imageAlt: "Robotic arm and technician at an automated production line"
	}
];
var capabilities = [
	"Electrical installation and maintenance support",
	"Automation and control systems support",
	"Pumps, motors, and rotating-equipment support",
	"Instrumentation and process-control support",
	"Mechanical and plant-maintenance coordination"
];
var capabilityMedia = [
	{
		image: "/images/service-electrical-installation.jpg",
		imageAlt: "Technician working on an electrical distribution panel"
	},
	{
		image: "/images/service-automation-control.jpg",
		imageAlt: "Technician at industrial automation control screens"
	},
	{
		image: "/images/service-pumps-motors-rotating.jpg",
		imageAlt: "Technician servicing a pump and motor assembly"
	},
	{
		image: "/images/service-instrumentation-process-control.jpg",
		imageAlt: "Process instrument fitted to industrial pipework"
	},
	{
		image: "/images/service-mechanical-plant-maintenance.jpg",
		imageAlt: "Technician at pipework carrying out mechanical and plant maintenance"
	}
];
//#endregion
export { company as a, services as c, capabilityMedia as i, brands as n, industries as o, capabilities as r, productCategories as s, Button as t };
