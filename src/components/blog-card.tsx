import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group">
      <Link href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900">
          <Image src={post.image} alt={`${post.title} architecture blog placeholder image`} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, 100vw" />
        </div>
        <div className="mt-5">
          <Badge>{post.category}</Badge>
          <h3 className="mt-4 text-xl font-semibold text-neutral-950 dark:text-white">{post.title}</h3>
          <p className="mt-3 leading-7 text-neutral-600 dark:text-neutral-400">{post.description}</p>
          <p className="mt-4 text-sm text-neutral-500">{formatDate(post.date)} · {post.readingTime}</p>
        </div>
      </Link>
    </article>
  );
}
