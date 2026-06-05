import type { FAQ, LocalPage, TeamMember, Testimonial } from "@/types";
import { teamImages } from "@/data/images";

export const faqs: FAQ[] = [
  {
    question: "What does a first consultation include?",
    answer:
      "The first consultation reviews your site, goals, timeline, budget range, approval needs, and the best engagement model for design or turnkey delivery.",
  },
  {
    question: "Do you handle both architecture and interiors?",
    answer:
      "Yes. Bhavya Drishti Architects can deliver architecture, interiors, construction management, visualization, and turnkey design-build services as separate or integrated scopes.",
  },
  {
    question: "How do you control project cost?",
    answer:
      "The team aligns design decisions with budget checkpoints, material specifications, vendor inputs, and phased scope signoffs before execution.",
  },
  {
    question: "Can images and content be replaced later?",
    answer:
      "Yes. Image URLs, copy, structured content, and replaceable brand assets are centralized in src/data, src/content, public/images, and public/logos.",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Bhavya Drishti Architects gave our home a calm, practical plan and managed the details with rare clarity. The process felt premium without becoming intimidating.",
    name: "Ananya Mehta",
    role: "Homeowner",
    project: "Courtyard House",
  },
  {
    quote:
      "The studio understood how our office needed to work, not just how it should look. Their documentation made execution far smoother.",
    name: "Rohan Kapoor",
    role: "Founder, Studio Client",
    project: "Atelier Office",
  },
  {
    quote:
      "The turnkey model helped us make fast decisions while keeping design quality visible at every stage.",
    name: "Mira Shah",
    role: "Villa Client",
    project: "Urban Villa",
  },
];

export const team: TeamMember[] = [
  {
    name: "Bhavya Desai",
    role: "Principal Architect",
    bio: "Leads concept strategy, spatial planning, and client design reviews across residential and commercial projects.",
    image: teamImages.principal,
  },
  {
    name: "Devika Rao",
    role: "Interior Design Lead",
    bio: "Shapes material palettes, furniture systems, lighting moods, and styling direction for premium interiors.",
    image: teamImages.interiorLead,
  },
  {
    name: "Arjun Menon",
    role: "Construction Manager",
    bio: "Coordinates vendors, site milestones, quality checks, and handover documentation for design-build work.",
    image: teamImages.constructionManager,
  },
];

export const timeline = [
  { year: "2012", event: "Studio practice begins with residential renovation and planning assignments." },
  { year: "2016", event: "Expanded into commercial interiors, visualization, and execution coordination." },
  { year: "2021", event: "Introduced integrated construction management for premium homes and offices." },
  { year: "2026", event: "Bhavya Drishti Architects launches a scalable digital platform for leads, projects, and editorial content." },
];

export const certifications = [
  "Council-aligned architectural documentation workflows",
  "Green material and passive design advisory network",
  "Vendor quality checklist and site safety protocols",
  "Approval documentation and consultant coordination process",
];

export const localPages: LocalPage[] = [
  {
    slug: "architect-in-city",
    title: "Architect in Your City",
    description: "Premium architecture and design-build services for residential and commercial clients in your city.",
    serviceFocus: "Architecture and full-service project planning",
    highlights: ["Site feasibility", "Approval drawings", "Design development", "Construction support"],
  },
  {
    slug: "residential-architect",
    title: "Residential Architect",
    description: "Custom home, villa, apartment, and renovation architecture with refined planning and documentation.",
    serviceFocus: "Residential architecture",
    highlights: ["Custom homes", "Villa planning", "Apartment renovations", "Interior-ready drawings"],
  },
  {
    slug: "commercial-architect",
    title: "Commercial Architect",
    description: "Commercial architecture and interior planning for offices, showrooms, retail, and hospitality spaces.",
    serviceFocus: "Commercial architecture",
    highlights: ["Office planning", "Retail customer journeys", "Brand spaces", "Durable specifications"],
  },
  {
    slug: "interior-designer",
    title: "Interior Designer",
    description: "Premium interiors with custom furniture, lighting, finishes, procurement support, and styling.",
    serviceFocus: "Interior design",
    highlights: ["Space planning", "Material palettes", "Furniture details", "Lighting strategy"],
  },
  {
    slug: "turnkey-construction",
    title: "Turnkey Construction",
    description: "Single-point design-build delivery for homes, offices, villas, and renovation projects.",
    serviceFocus: "Turnkey design and build",
    highlights: ["Budget alignment", "Vendor management", "Site reporting", "Handover support"],
  },
  {
    slug: "house-design",
    title: "House Design",
    description: "Elegant, practical house design with strong planning, daylight, materials, and build-ready documentation.",
    serviceFocus: "House design",
    highlights: ["Floor plans", "Facade design", "3D visualization", "Construction drawings"],
  },
  {
    slug: "villa-design",
    title: "Villa Design",
    description: "Luxury villa design integrating architecture, interiors, landscape, and turnkey execution.",
    serviceFocus: "Villa design",
    highlights: ["Luxury planning", "Landscape integration", "Interior coordination", "Turnkey delivery"],
  },
];
