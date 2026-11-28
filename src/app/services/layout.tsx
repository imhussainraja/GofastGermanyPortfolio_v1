import type { ReactNode } from "react";
import { ContentFooter } from "@/components/content-footer";
import { Header, SiteProvider } from "@/components/site-interactions";
import "./services.css";

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return <SiteProvider><a className="skip-link" href="#main-content">Skip to content</a><Header activePage="services" />{children}<ContentFooter /></SiteProvider>;
}
