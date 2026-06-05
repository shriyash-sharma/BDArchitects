import type { Service } from "@/types";
import { serviceImages } from "@/data/images";

const commonFaqs = [
  {
    question: "How early should we involve Bhavya Drishti Architects?",
    answer:
      "The strongest outcomes begin before a plot is purchased, leased, or renovated. Early involvement lets the team validate feasibility, approvals, budget, and design direction before major commitments are made.",
  },
  {
    question: "Can the service be combined with turnkey execution?",
    answer:
      "Yes. Every design service can be extended into construction management or a complete turnkey design-build engagement with clear scope, milestones, and procurement schedules.",
  },
];

export const services: Service[] = [
  {
    slug: "architectural-design",
    title: "Architectural Design",
    eyebrow: "Concept to construction drawings",
    summary: "Context-led architecture for homes, workplaces, hospitality spaces, and mixed-use buildings.",
    description:
      "Bhavya Drishti Architects develops architectural concepts, planning drawings, facade direction, technical documentation, and build-ready design packages that balance beauty, constructability, approvals, and long-term performance.",
    heroImage: serviceImages.architectural,
    benefits: ["Site-responsive planning", "Approval-aware documentation", "Cost-conscious material strategy", "Integrated structural and MEP coordination"],
    process: ["Site study", "Concept design", "Design development", "Technical drawings", "Construction support"],
    faqs: commonFaqs,
  },
  {
    slug: "residential-design",
    title: "Residential Design",
    eyebrow: "Homes with proportion and warmth",
    summary: "Custom residences, villas, apartments, and family homes shaped around everyday life.",
    description:
      "From compact city homes to premium villas, the studio creates residential spaces with careful zoning, daylight planning, privacy, storage, and a refined material language.",
    heroImage: serviceImages.residential,
    benefits: ["Personalized layouts", "Natural light and ventilation", "Future-ready family planning", "Interior-ready architectural detailing"],
    process: ["Lifestyle brief", "Space planning", "Material palette", "Tender drawings", "Site reviews"],
    faqs: commonFaqs,
  },
  {
    slug: "commercial-design",
    title: "Commercial Design",
    eyebrow: "Brand-led business spaces",
    summary: "Efficient offices, retail spaces, showrooms, and hospitality environments built for performance.",
    description:
      "Commercial design engagements combine customer journey, brand expression, compliance, operational workflows, and durable detailing for high-traffic environments.",
    heroImage: serviceImages.commercial,
    benefits: ["Workflow-led layouts", "Brand experience planning", "Durable specification", "Phased execution strategy"],
    process: ["Business brief", "Experience mapping", "Concept design", "Technical package", "Execution oversight"],
    faqs: commonFaqs,
  },
  {
    slug: "interior-design",
    title: "Interior Design",
    eyebrow: "Detailed interior environments",
    summary: "Premium interiors with space planning, material curation, lighting, furniture, and styling.",
    description:
      "The interiors team creates cohesive rooms and full properties with precise drawings, custom furniture, lighting layers, finishes, procurement guidance, and styling direction.",
    heroImage: serviceImages.interior,
    benefits: ["Cohesive material palette", "Custom furniture detailing", "Lighting and mood planning", "Procurement-ready specifications"],
    process: ["Interior audit", "Mood and layout", "Furniture drawings", "Procurement", "Styling and handover"],
    faqs: commonFaqs,
  },
  {
    slug: "3d-visualization-rendering",
    title: "3D Visualization & Rendering",
    eyebrow: "Decisions before construction",
    summary: "Photorealistic renders, walkthroughs, and visual studies for confident design decisions.",
    description:
      "Visualization services translate drawings into realistic exterior, interior, facade, and landscape images so clients can evaluate materials, lighting, scale, and atmosphere early.",
    heroImage: serviceImages.visualization,
    benefits: ["Photorealistic scenes", "Material comparison", "Client presentation support", "Reduced site-stage uncertainty"],
    process: ["Model setup", "Camera studies", "Material mapping", "Lighting pass", "Final renders"],
    faqs: commonFaqs,
  },
  {
    slug: "construction-management",
    title: "Construction Management",
    eyebrow: "Design intent protected on site",
    summary: "Planning, coordination, quality checks, and reporting for smoother construction delivery.",
    description:
      "Bhavya Drishti Architects supports procurement, contractor coordination, site review, quality control, schedule tracking, and design clarification throughout construction.",
    heroImage: serviceImages.construction,
    benefits: ["Transparent milestones", "Quality inspection cadence", "Vendor coordination", "Cost and timeline visibility"],
    process: ["Execution plan", "Vendor alignment", "Site monitoring", "Quality reporting", "Snag closure"],
    faqs: commonFaqs,
  },
  {
    slug: "building-approval-sanctions",
    title: "Building Approval & Sanctions",
    eyebrow: "Approval-ready documentation",
    summary: "Guidance and drawing packages for municipal approvals, sanctions, and compliance workflows.",
    description:
      "The team prepares approval-focused drawing sets and coordinates with consultants to help clients move through building sanction and compliance stages with clarity.",
    heroImage: serviceImages.approval,
    benefits: ["Code-aware planning", "Clear drawing packages", "Consultant coordination", "Reduced approval rework"],
    process: ["Document review", "Compliance mapping", "Approval drawings", "Submission support", "Revision tracking"],
    faqs: commonFaqs,
  },
  {
    slug: "renovation-remodeling",
    title: "Renovation & Remodeling",
    eyebrow: "Existing spaces, renewed intelligently",
    summary: "Structural, spatial, and interior upgrades for homes, offices, retail, and hospitality spaces.",
    description:
      "Renovation work starts with careful measurement and constraints mapping, then reworks layouts, services, finishes, and execution sequencing for minimal disruption.",
    heroImage: serviceImages.renovation,
    benefits: ["Constraint-led planning", "Phased execution", "Material reuse strategy", "Before-after visualization"],
    process: ["Site audit", "Measured drawings", "Design options", "Execution phasing", "Handover"],
    faqs: commonFaqs,
  },
  {
    slug: "landscape-design",
    title: "Landscape Design",
    eyebrow: "Outdoor rooms and soft edges",
    summary: "Terraces, courtyards, gardens, arrival courts, and planting concepts integrated with architecture.",
    description:
      "Landscape design combines movement, shade, planting, water, lighting, and material transitions to extend the built environment into memorable outdoor spaces.",
    heroImage: serviceImages.landscape,
    benefits: ["Climate-responsive planting", "Outdoor living zones", "Lighting and irrigation planning", "Architecture-landscape continuity"],
    process: ["Site and sun study", "Concept plan", "Planting palette", "Lighting plan", "Execution drawings"],
    faqs: commonFaqs,
  },
  {
    slug: "turnkey-design-build",
    title: "Turnkey Design & Build",
    eyebrow: "One accountable studio",
    summary: "Integrated design, procurement, construction coordination, and handover from a single team.",
    description:
      "Turnkey delivery brings concept, technical detailing, budgets, vendors, site execution, and finishing under a unified process with accountable project communication.",
    heroImage: serviceImages.turnkey,
    benefits: ["Single-point accountability", "Integrated budgets", "Faster decisions", "Coordinated site execution"],
    process: ["Scope freeze", "Budget signoff", "Procurement", "Execution", "Final handover"],
    faqs: commonFaqs,
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
