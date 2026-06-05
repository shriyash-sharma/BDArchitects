export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  description: string;
  heroImage: string;
  benefits: string[];
  process: string[];
  faqs: FAQ[];
};

export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Interior"
  | "Landscape"
  | "Renovation"
  | "Turnkey";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  image: string;
  gallery: string[];
  summary: string;
  overview: string;
  scope: string[];
  challenges: string[];
  solutions: string[];
  technologies: string[];
  beforeImage: string;
  afterImage: string;
};

export type FAQ = {
  question: string;
  answer: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  project: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

export type BlogFrontmatter = {
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  author: string;
  image: string;
};

export type LocalPage = {
  slug: string;
  title: string;
  description: string;
  serviceFocus: string;
  highlights: string[];
};
