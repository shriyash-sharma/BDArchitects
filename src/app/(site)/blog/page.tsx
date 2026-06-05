import { BlogCard } from "@/components/blog-card";
import { Breadcrumb } from "@/components/breadcrumb";
import { Newsletter } from "@/components/newsletter";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { getAllBlogPosts } from "@/lib/blog";
import { breadcrumbJsonLd, generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: "Architecture Blog | Bhavya Drishti Architects Journal",
  description: "Architecture, interior design, construction management, approvals, renovation, and turnkey design-build insights from Bhavya Drishti Architects.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllBlogPosts();
  const categories = Array.from(new Set(posts.map((post) => post.category)));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }])} />
      <Breadcrumb items={[{ label: "Blog", href: "/blog" }]} />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">Journal</p>
              <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">Architecture, interiors, and construction notes.</h1>
            </div>
            <Newsletter />
          </div>
          <div className="mt-8 flex flex-wrap gap-2">{categories.map((category) => <Badge key={category}>{category}</Badge>)}</div>
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">{posts.map((post) => <BlogCard key={post.slug} post={post} />)}</div>
        </div>
      </section>
    </>
  );
}
