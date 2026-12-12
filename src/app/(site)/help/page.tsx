import Link from "next/link";
import type { Metadata } from "next";
import { help } from "@/content/articles";
import { Banner } from "@/components/Page";
import { Cta, Faq, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Help centre" };
export default function Help() {
  return (<><Banner chip="Help" title="How to get things done"><Link href="/contact" className="btn-white">Contact support</Link></Banner>
    <Section><Heading title="Guides" /><div className="mt-10"><Faq items={help} /></div></Section><Cta /></>);
}
