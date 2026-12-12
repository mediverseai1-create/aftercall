import type { Metadata } from "next";
import Tabs from "@/components/Tabs";
import { Band, Cards, Cta, Heading, Hero, Section, Stack } from "@/components/sections";
import { Visual } from "@/components/visuals";
export const metadata: Metadata = { title: "AI sales assistant" };
export default function Assistant() {
  return (<><Hero chip="Overview" title="One assistant, not a shelf of templates" text="An AI sales assistant should know the deal it is helping with. AfterCall keeps that knowledge and does the chores around it."><Visual kind="ask" /></Hero><Band />
    <Section><Heading title="Many disconnected agents are not autonomy" text="Separate tools that each see one call cannot tell you what changed across five." /><div className="mt-10"><Cards cross items={[{ title: "Isolated prompts", text: "Each starts from nothing." }, { title: "Invented figures", text: "Models guess totals." }, { title: "Silent edits", text: "Automation overwrites good data." }]} /></div></Section>
    <Section tone="white"><Heading title="How AfterCall works" /><div className="mt-10"><Tabs tabs={[{ name: "Capture", title: "Conversations become structure", text: "Transcripts and audio are turned into fields, people and actions.", points: ["Blank when not said", "Quotes retained"], visual: "summary" }, { name: "Remember", title: "History builds per deal", text: "Each call adds to what is known.", points: ["Scoped to your workspace", "Searchable"], visual: "pipeline" }, { name: "Act", title: "Drafts and tasks follow", text: "The follow-through is prepared for review.", points: ["Email", "Brief", "Plan"], visual: "email" }, { name: "Check", title: "You approve changes", text: "Nothing is written to a record without a yes.", points: ["Evidence shown", "Rejectable"], visual: "crm" }]} /></div></Section>
    <Section tone="cream"><Heading title="Less busywork, more selling" /><div className="mt-10"><Cards items={[{ title: "Follow-ups", text: "Drafted.", href: "/product/follow-up-emails" }, { title: "Summaries", text: "Structured.", href: "/product/summaries" }, { title: "Records", text: "Suggested.", href: "/product/crm-autofill" }]} /></div></Section><Stack /><Cta /></>);
}
