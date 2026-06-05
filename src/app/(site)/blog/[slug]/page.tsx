import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { BlogCard } from "@/components/blog-card";
import { Breadcrumb } from "@/components/breadcrumb";
import { CTA } from "@/components/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { getBlogPost, getBlogSlugs, getRelatedPosts } from "@/lib/blog";
import { articleJsonLd, breadcrumbJsonLd, generatePageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return generatePageMetadata({
    title: `${post.title} | Bhavya Drishti Architects Blog`,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
    publishedTime: post.date,
    keywords: post.tags,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const related = getRelatedPosts(post.slug, post.category);
  const headings = Array.from(post.content.matchAll(/^##\s+(.+)$/gm)).map((match) => match[1]);

  return (
    <>
      <JsonLd data={[articleJsonLd({ title: post.title, description: post.description, path: `/blog/${post.slug}`, image: post.image, date: post.date, author: post.author }), breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: post.title, href: `/blog/${post.slug}` }])]} />
      <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: post.title, href: `/blog/${post.slug}` }]} />
      <article className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Badge>{post.category}</Badge>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-8 text-neutral-600 dark:text-neutral-400">{post.description}</p>
          <p className="mt-5 text-sm text-neutral-500">{formatDate(post.date)} · {post.readingTime} · {post.author}</p>
          <div className="mt-8 flex flex-wrap gap-2">{post.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}</div>
        </div>
        <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8"><div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900"><Image src={post.image} alt={`${post.title} architecture article hero image`} fill priority className="object-cover" sizes="100vw" /></div></div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[240px_1fr] lg:px-8">
          <aside className="hidden lg:block"><div className="sticky top-28 rounded-lg border border-neutral-200 p-5 dark:border-neutral-800"><h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">Table of Contents</h2><ol className="mt-4 grid gap-3 text-sm text-neutral-600 dark:text-neutral-400">{headings.map((heading) => <li key={heading}>{heading}</li>)}</ol></div></aside>
          <div className="prose-bd max-w-none"><MDXRemote source={post.content} /></div>
        </div>
        <div className="mx-auto mt-12 max-w-4xl px-4 sm:px-6 lg:px-8"><section className="rounded-lg border border-neutral-200 p-6 dark:border-neutral-800"><h2 className="text-2xl font-semibold">Author</h2><p className="mt-3 leading-7 text-neutral-600 dark:text-neutral-400">{post.author} writes practical notes on architecture, interiors, approvals, and design-build delivery for Bhavya Drishti Architects.</p></section></div>
      </article>
      {related.length ? <section className="bg-neutral-100 py-16 dark:bg-neutral-900"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><h2 className="text-3xl font-semibold">Related posts</h2><div className="mt-8 grid gap-8 md:grid-cols-3">{related.map((item) => <BlogCard key={item.slug} post={item} />)}</div></div></section> : null}
      <CTA />
    </>
  );
}
