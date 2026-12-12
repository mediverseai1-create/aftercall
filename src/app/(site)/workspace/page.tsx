import type { Metadata } from "next";
import { features } from "@/content/features";
import { Band, Cards, Cta, Heading, Hero, Rows, Section } from "@/components/sections";
import { Visual } from "@/components/visuals";
export const metadata: Metadata = { title: "Workspace" };
export default function Workspace() {
  return (<><Hero chip="Workspace" title="A workspace shaped around how reps work" text="Pipeline, deal pages and shared snippets, kept current by your calls."><Visual kind="pipeline" /></Hero><Band />
    <Section tone="cream"><Heading title="Work each opportunity in its own room" /><div className="mt-16"><Rows rows={[{ chip: "Pipeline", title: "See every deal at a glance", text: "Board and table views with computed totals.", ticks: ["Stages", "Filters", "Export"], visual: "pipeline" }, { chip: "Deal", title: "Open one and get the whole story", text: "Calls, people, tasks and risks together.", ticks: ["Timeline", "Checks", "AI tools"], visual: "play" }]} /></div></Section>
    <Section><Heading title="Explore the workspace" /><div className="mt-10"><Cards items={features.filter((f) => f.group === "Workspace").map((f) => ({ title: f.name, text: f.text, href: `/product/${f.slug}` }))} /></div></Section><Cta /></>);
}
