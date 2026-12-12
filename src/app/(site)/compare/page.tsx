import type { Metadata } from "next";
import { comparisons } from "@/content/compare";
import { Banner } from "@/components/Page";
import { Cards, Cta, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Comparisons" };
export default function Compare() {
  return (<><Banner chip="Comparisons" title="Plain answers on how we differ" text="Where AfterCall fits, and where another tool is the better choice." />
    <Section><Heading title="How AfterCall stacks up" /><div className="mt-10"><Cards items={comparisons.map((c) => ({ title: `AfterCall vs ${c.name}`, text: c.them, href: `/compare/${c.slug}` }))} /></div></Section>
    <Section tone="cream"><Heading title="Working alongside other tools" /><div className="mt-10"><Cards items={[{ title: "Recorders", text: "Upload or paste their transcripts.", href: "/integrations" }, { title: "CRMs", text: "Move data with CSV, webhooks or API.", href: "/integrations#api" }, { title: "AI agents", text: "Connect through MCP.", href: "/integrations#mcp" }]} /></div></Section><Cta /></>);
}
