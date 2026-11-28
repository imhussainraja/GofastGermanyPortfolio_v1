import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site-url";
import { services, requirementsReviewedAt } from "@/lib/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/") },
    { url: absoluteUrl("/blog/") },
    { url: absoluteUrl("/book-consultation/") },
    { url: absoluteUrl("/contact/") },
    { url: absoluteUrl("/success-stories/") },
    { url: absoluteUrl("/services/"), lastModified: requirementsReviewedAt },
    ...services.map(service => ({ url: absoluteUrl(`/services/${service.slug}/`), lastModified: requirementsReviewedAt })),
    ...blogPosts.map(post => ({ url: absoluteUrl(`/blog/${post.slug}/`), lastModified: post.updatedAt })),
  ];
}
