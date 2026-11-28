import type { Metadata } from "next";
import { BlogCard } from "@/components/blog-card";
import { blogPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site-url";

const title = "Germany Study, Visa & Ausbildung Blog | GOFASTGERMANY";
const description = "Plan your future in Germany with practical articles on student visas, master’s applications, Ausbildung, and German grade conversion.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/" },
  openGraph: { title, description, url: "/blog/", type: "website", images: [{ url: "/images/berlin.jpg", alt: "Berlin landmarks in Germany" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/berlin.jpg"] },
};

export default function BlogIndex() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: absoluteUrl("/blog/"),
    mainEntity: { "@type": "ItemList", itemListElement: blogPosts.map((post, index) => ({ "@type": "ListItem", position: index + 1, name: post.title, url: absoluteUrl(`/blog/${post.slug}/`) })) },
  };
  return <main id="main-content" className="blog-index">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <section className="blog-index-intro"><div className="container"><p className="eyebrow">The GOFASTGERMANY Blog</p><h1>A little knowledge.<br /><span>A clearer path to Germany.</span></h1><p>Practical guides for the decisions ahead — from your first application to your next chapter in Germany.</p></div></section>
    <section className="container blog-listing" aria-labelledby="latest-articles"><div className="blog-listing-heading"><h2 id="latest-articles">Guides for your journey</h2><span>{blogPosts.length} articles · Written by the GOFASTGERMANY team</span></div><div className="blog-index-grid">{blogPosts.map(post => <BlogCard key={post.slug} post={post} />)}</div></section>
  </main>;
}
