import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionButton } from "@/components/site-interactions";
import { BlogCard } from "@/components/blog-card";
import { blogPosts, formatBlogDate, getBlogPost, getPostWordCount, getReadingTime } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site-url";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(post => ({ slug: post.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();
  const title = `${post.seoTitle} | GOFASTGERMANY`;
  const path = `/blog/${post.slug}/`;
  return {
    title, description: post.description,
    alternates: { canonical: path },
    authors: [{ name: "GOFASTGERMANY Team", url: absoluteUrl("/#about") }],
    openGraph: { type: "article", title, description: post.description, url: path, publishedTime: post.publishedAt, modifiedTime: post.updatedAt, authors: ["GOFASTGERMANY Team"], section: post.category, images: [{ url: post.image, alt: post.imageAlt }] },
    twitter: { card: "summary_large_image", title, description: post.description, images: [post.image] },
  };
}

export default async function BlogArticle({ params }: PageProps) {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();
  const articleUrl = absoluteUrl(`/blog/${post.slug}/`);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BlogPosting", "@id": `${articleUrl}#article`, url: articleUrl, mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl }, headline: post.title, description: post.description, image: [absoluteUrl(post.image)], datePublished: post.publishedAt, dateModified: post.updatedAt, author: { "@type": "Organization", name: "GOFASTGERMANY Team", url: absoluteUrl("/#about") }, publisher: { "@type": "Organization", name: "GOFASTGERMANY", url: absoluteUrl("/") }, articleSection: post.category, inLanguage: "en", wordCount: getPostWordCount(post), citation: post.sources.map(source => source.url) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog/") }, { "@type": "ListItem", position: 3, name: post.title, item: articleUrl }] },
    ],
  };

  return <main id="main-content" className="blog-article-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <article>
      <header className="article-header container">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/blog/">Blog</Link><span aria-hidden="true">/</span><span aria-current="page">{post.category}</span></nav>
        <span className="article-category">{post.category}</span><h1>{post.title}</h1>
        <p className="article-introduction">{post.introduction}</p>
        <div className="article-byline"><span className="author-mark" aria-hidden="true">G</span><div><strong>GOFASTGERMANY Team</strong><p>Published <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time> · {getReadingTime(post)} min read</p></div></div>
        <div className="article-cover"><Image src={post.image} alt={post.imageAlt} fill priority sizes="(max-width: 1100px) 100vw, 1100px" /></div>
      </header>
      <div className="container article-layout">
        <aside className="article-toc"><nav aria-label="On this page"><h2>In this article</h2><ol>{post.sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}<li><a href="#frequently-asked-questions">Frequently asked questions</a></li><li><a href="#official-sources">Official sources</a></li></ol></nav></aside>
        <div className="article-content">
          <div className="article-takeaway"><strong>Before you start</strong><p>{post.takeaway}</p></div>
          {post.sections.map(section => <section key={section.id} id={section.id} className="article-section"><h2>{section.title}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>}{section.sourceIds && <p className="section-sources">Source: {section.sourceIds.map((sourceId, index) => <span key={sourceId}>{index > 0 && " · "}<a href={post.sources[sourceId].url} target="_blank" rel="noopener noreferrer">{post.sources[sourceId].title}</a></span>)}</p>}</section>)}
          {post.toolLink && <a href={post.toolLink.href} className="button button-yellow article-tool-link">{post.toolLink.label}</a>}
          <section id="frequently-asked-questions" className="article-section article-faqs"><h2>Frequently asked questions</h2>{post.faqs.map(faq => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</section>
          <section id="official-sources" className="article-section article-sources"><h2>Official sources</h2><p>Sources checked on <time dateTime={post.updatedAt}>{formatBlogDate(post.updatedAt)}</time>. Requirements can change; use the relevant institution’s current instructions for your application.</p><ul>{post.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a></li>)}</ul><p className="article-note">GOFASTGERMANY is an independent guidance service. Links to official organizations are references and do not imply affiliation.</p></section>
          <div className="article-consultation"><p className="eyebrow">Make your next step a clear one</p><h2>Let’s talk about your Germany plans.</h2><p>Bring your questions. We’ll help you organize your options and preparation.</p><ActionButton kind="consultation">Book a Consultation</ActionButton></div>
        </div>
      </div>
    </article>
    <section className="container related-articles" aria-labelledby="related-heading"><div className="blog-listing-heading"><h2 id="related-heading">Keep planning your journey</h2><Link href="/blog/" className="text-link">All articles</Link></div><div className="resources-grid">{blogPosts.filter(item => item.slug !== post.slug).map(item => <BlogCard key={item.slug} post={item} />)}</div></section>
  </main>;
}
