import Link from "next/link";
import type { Metadata } from "next";
import { walkthroughs } from "@/content/articles";
import { ArticleGrid, Banner } from "@/components/Page";
import { Cards, Cta, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Walkthroughs" };
export default function Webinars() {
  return (<><Banner chip="Walkthroughs" title="See the product at work" text="Written tours you can read at your own pace. Live sessions are not scheduled yet; ask for one and we will arrange it."><Link href="/book-a-demo" className="btn-white">Request a live session</Link></Banner>
    <Section><Heading title="Guided walkthroughs" text="Each uses made-up companies and sample data." /><div className="mt-10"><ArticleGrid items={walkthroughs} base="/walkthroughs" /></div></Section>
    <Section tone="cream"><Heading title="Check out these other resources" /><div className="mt-10"><Cards items={[{ title: "Playbook", text: "Six steps to bring AI into a sales routine.", href: "/playbook" }, { title: "Templates", text: "Prompts and formats you can copy.", href: "/templates" }, { title: "Blog", text: "Shorter reads on selling.", href: "/blog" }]} /></div></Section><Cta /></>);
}
