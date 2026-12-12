import type { Metadata } from "next";
import { posts, walkthroughs } from "@/content/articles";
import { ArticleGrid, Banner } from "@/components/Page";
import { Cards, Cta, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Resource hub" };
export default function Resources() {
  return (<><Banner chip="Resource Hub" title="Walkthroughs, templates, comparisons and articles" text="Everything we have written to help you sell with less admin." />
    <Section><Heading title="Browse by type" /><div className="mt-10"><Cards items={[{ title: "Walkthroughs", text: "Product tours.", href: "/webinars" }, { title: "Templates", text: "Ready prompts and email formats.", href: "/templates" }, { title: "Comparisons", text: "How AfterCall differs.", href: "/compare" }, { title: "Playbook", text: "Introducing AI to a team.", href: "/playbook" }, { title: "Glossary", text: "Sales vocabulary.", href: "/glossary" }, { title: "Help centre", text: "Product how-tos.", href: "/help" }]} /></div></Section>
    <Section tone="white"><Heading title="Latest walkthroughs" /><div className="mt-10"><ArticleGrid items={walkthroughs} base="/walkthroughs" /></div></Section>
    <Section><Heading title="From the blog" /><div className="mt-10"><ArticleGrid items={posts.slice(0, 3)} base="/blog" /></div></Section><Cta /></>);
}
