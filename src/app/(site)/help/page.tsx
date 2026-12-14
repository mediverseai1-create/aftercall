import Link from "next/link";
import type { Metadata } from "next";
import { help } from "@/content/articles";
import { helpGroups } from "@/content/articlesMore";
import { Banner } from "@/components/Page";
import { Cards, Cta, Faq, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Help centre" };
const id = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");
export default function Help() {
  return (<><Banner chip="Help" title="How to get things done"><Link href="/contact" className="btn-white">Contact support</Link></Banner>
    <Section><Heading title="Common tasks" /><div className="mt-10"><Faq items={help} /></div>
      <nav className="mt-10 flex flex-wrap justify-center gap-2" aria-label="Topics">{helpGroups.map(([g]) => <a key={g} href={`#${id(g)}`} className="border border-line bg-white px-4 py-2">{g}</a>)}</nav></Section>
    {helpGroups.map(([g, items], i) => <Section key={g} id={id(g)} tone={i % 2 ? "paper" : "white"}><Heading title={g} /><div className="mt-10"><Faq items={items} /></div></Section>)}
    <Section tone="cream"><Heading title="Still stuck?" /><div className="mt-10"><Cards items={[{ title: "FAQ", text: "Product, data and billing questions.", href: "/faq" }, { title: "Walkthroughs", text: "Worked examples.", href: "/walkthroughs" }, { title: "Contact", text: "Send us the details.", href: "/contact" }]} /></div></Section><Cta /></>);
}
