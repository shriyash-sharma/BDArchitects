import type { MetadataRoute } from "next";
import { localPages } from "@/data/content";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { getAllBlogPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/about", "/services", "/projects", "/blog", "/contact", "/calculator"];
  const routes = [
    ...staticRoutes,
    ...services.map((service) => `/services/${service.slug}`),
    ...projects.map((project) => `/projects/${project.slug}`),
    ...getAllBlogPosts().map((post) => `/blog/${post.slug}`),
    ...localPages.map((page) => `/${page.slug}`),
  ];

  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.75,
  }));
}
