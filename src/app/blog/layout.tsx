import type { ReactNode } from "react";
import { Header, SiteProvider } from "@/components/site-interactions";
import { ContentFooter } from "@/components/content-footer";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return <SiteProvider>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header activePage="blog" />
    {children}
    <ContentFooter />
  </SiteProvider>;
}
