export const siteConfig = {
  name: "BD Architects",
  legalName: "BD Architects Design & Build Studio",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bdarchitects.example",
  description:
    "BD Architects is a premium architecture, interior design, construction management, and turnkey design-build firm.",
  address: "Studio 14, Design Avenue, Central Business District, Your City 000000",
  email: "hello@bdarchitects.example",
  phone: "+91 98765 43210",
  whatsapp: "https://wa.me/919876543210",
  socials: {
    instagram: "https://instagram.com/bdarchitects",
    linkedin: "https://linkedin.com/company/bdarchitects",
    facebook: "https://facebook.com/bdarchitects",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
};

export const stats = [
  { value: "18+", label: "Years of combined studio experience" },
  { value: "240+", label: "Homes, offices, and interiors delivered" },
  { value: "42", label: "Design-build specialists and consultants" },
  { value: "96%", label: "Client referral and repeat engagement rate" },
];

export const processSteps = [
  "Discovery and site feasibility",
  "Concept design and budget alignment",
  "Approvals, technical drawings, and vendor planning",
  "Construction management and quality checks",
  "Handover with documentation and aftercare",
];
