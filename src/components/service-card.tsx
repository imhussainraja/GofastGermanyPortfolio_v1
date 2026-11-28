import Link from "next/link";
import { Icon } from "./icon";
import type { Service } from "@/lib/services";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return <article className={`service-card service-${index}`}>
    <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
    <Icon name={service.icon} className="service-icon" />
    <div><h3>{service.title}</h3><p>{service.description}</p><Link href={`/services/${service.slug}/`} className="text-link">Learn More <span aria-hidden="true">→</span></Link></div>
  </article>;
}
