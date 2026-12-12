import type { Metadata } from "next";
import { faqs } from "@/content/articles";
import { Banner } from "@/components/Page";
import { Cta, Faq, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "FAQ" };
export default function FaqPage() {
  return (<><Banner chip="FAQ" title="Frequently asked questions" />
    {faqs.map(([g, items], i) => <Section key={g} tone={i % 2 ? "white" : "paper"}><Heading title={g} /><div className="mt-10"><Faq items={items} /></div></Section>)}<Cta /></>);
}
