"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Icon } from "./icon";
import { MastersEligibilityChecker } from "./masters-eligibility-checker";
import "./assessment-tools.css";

type Tool = "eligibility" | "grade" | "anabin";
const tabs = [{ id: "eligibility", label: "Check Eligibility", icon: "person", title: "Check Your Eligibility", description: "Your initial master’s preparation assessment" }, { id: "grade", label: "German Grade", icon: "calculator", title: "German Grade Calculator", description: "Convert your grades with the modified Bavarian formula" }, { id: "anabin", label: "Anabin Status", icon: "building", title: "Check Recognition in Anabin", description: "Review your institution and qualification separately" }] as const;

export function AssessmentTools({ initialTab, gradeCalculator }: { initialTab: "eligibility" | "grade"; gradeCalculator: ReactNode }) {
  const [active, setActive] = useState<Tool>(initialTab);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = tabs.find(tab => tab.id === active)!;
  function keyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault(); setActive(tabs[next].id); tabRefs.current[next]?.focus();
  }
  function activate(tool: Tool) { setActive(tool); tabRefs.current[0]?.closest("dialog")?.scrollTo({ top: 0, behavior: "auto" }); }
  return <div className="assessment-tools"><div className="assessment-tabs" role="tablist" aria-label="Study assessment tools">{tabs.map((tab, index) => <button key={tab.id} type="button" role="tab" id={`tool-tab-${tab.id}`} aria-controls={`tool-panel-${tab.id}`} aria-selected={active === tab.id} tabIndex={active === tab.id ? 0 : -1} ref={element => { tabRefs.current[index] = element; }} onClick={() => activate(tab.id)} onKeyDown={event => keyDown(event, index)}><Icon name={tab.icon} /><span>{tab.label}</span></button>)}</div>
    <div className="assessment-tool-heading"><span><Icon name={current.icon} /></span><div><h2 id="dialog-title">{current.title}</h2><p>{current.description}</p></div></div>
    <div id="tool-panel-eligibility" role="tabpanel" aria-labelledby="tool-tab-eligibility" hidden={active !== "eligibility"}><MastersEligibilityChecker /></div>
    <div id="tool-panel-grade" role="tabpanel" aria-labelledby="tool-tab-grade" hidden={active !== "grade"}>{gradeCalculator}</div>
    <div id="tool-panel-anabin" role="tabpanel" aria-labelledby="tool-tab-anabin" hidden={active !== "anabin"}><div className="assessment-anabin"><p>Anabin is the official database for reviewing foreign institutions and qualifications. This panel helps you prepare a check; it does not run a live recognition assessment.</p><ol><li>Search for your institution under <strong>Institutionen</strong> and review its status.</li><li>Check your qualification under <strong>Hochschulabschlüsse</strong>, including any conditions.</li><li>Keep the relevant entries and ask your target university about unclear or missing information.</li></ol><p>A university entry alone does not establish the recognition of every degree it awards.</p><a className="button button-yellow assessment-primary" href="https://anabin.kmk.org/" target="_blank" rel="noopener noreferrer"><Icon name="building" />Open Official Anabin Database <span aria-hidden="true">↗</span></a><a className="assessment-anabin-source" href="https://www.uni-assist.de/en/how-to-apply/get-information/master/" target="_blank" rel="noopener noreferrer">Read uni-assist’s recognition guidance ↗</a></div></div>
  </div>;
}
