export const siteConfig = {
  name: "BD Architects",
  legalName: "BD Architects Design & Build Studio",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bdarchitects.example",
  description:
    "BD Architects is a premium architecture, interior design, construction management, and turnkey design-build firm.",
  address: "103, Shanti Height Block-C, Krishna Avenue, Limbodi, Indore 452020",
  email: "hello@bdarchitects.example",
  phone: "+91 97545 55880",
  whatsappNumber: "919754555880",
  whatsapp:
    "https://wa.me/919754555880?text=Hello%20BD%20Architects%2C%20I%20would%20like%20to%20discuss%20a%20project%20consultation.",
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
