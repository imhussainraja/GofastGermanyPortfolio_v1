import Link from "next/link";
import { Brand } from "./brand";
import { siteConfig } from "@/lib/site-config";

export function ContentFooter() {
  return <footer className="site-footer blog-footer"><div className="container blog-footer-inner">
    <div><Brand light /><p>Practical guidance for your next chapter in Germany.</p></div>
    <nav aria-label="Footer navigation"><Link href="/">Home</Link><Link href="/success-stories/">Success Stories</Link><Link href="/blog/">Blog</Link><Link href="/services/">Our Services</Link><Link href="/book-consultation/">Book a Session</Link><Link href="/contact/">Contact</Link></nav>
    <div><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">{siteConfig.displayPhone} · WhatsApp</a></div>
  </div><div className="container footer-bottom"><p>© {new Date().getFullYear()} GOFASTGERMANY. All rights reserved.</p><span>Study. Train. Work. Thrive.</span></div></footer>;
}
