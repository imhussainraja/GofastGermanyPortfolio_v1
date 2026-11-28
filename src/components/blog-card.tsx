import Image from "next/image";
import Link from "next/link";
import { getReadingTime, type BlogPost } from "@/lib/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  const href = `/blog/${post.slug}/`;
  return <article className="resource-card blog-card">
    <Link href={href} className="resource-image blog-card-image" aria-label={post.title} tabIndex={-1}>
      <Image src={post.image} alt={post.imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" />
      <span>{post.imageLabel}</span>
    </Link>
    <div className="resource-content">
      <div className="blog-card-meta"><span>{post.category}</span><span>{getReadingTime(post)} min read</span></div>
      <h3><Link href={href}>{post.title}</Link></h3>
      <p>{post.description}</p>
      <Link href={href} className="text-link" aria-label={`Read article: ${post.title}`}>Read Article</Link>
    </div>
  </article>;
}
