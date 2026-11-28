import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icon";
import type { SuccessStory } from "@/lib/success-stories";
import "./success-story-card.css";

export function SuccessStoryCard({ story }: { story: SuccessStory }) {
  return <article className="student-story-card">
    <Link className="student-story-image" href={`/success-stories/#${story.slug}`} aria-label={`Read ${story.name}’s success story`}>
      <Image src={story.image} alt={`${story.name}’s Germany study visa approval shared with Go Fast Germany`} fill sizes="(max-width: 700px) 100vw, 33vw" />
    </Link>
    <div className="student-story-copy"><span className="student-story-status"><Icon name="check" />Study Visa Approved</span><h3><Link href={`/success-stories/#${story.slug}`}>{story.name}</Link></h3><p className="student-story-meta">2026 intake · Germany{story.hometown ? ` · ${story.hometown}` : ""}</p>
      {story.quote && <blockquote>“{story.quote}”</blockquote>}
      <p className="student-story-caption">{story.caption}</p>
      <Link className="text-link" href={`/success-stories/#${story.slug}`}>Read the story <span aria-hidden="true">→</span></Link>
    </div>
  </article>;
}
