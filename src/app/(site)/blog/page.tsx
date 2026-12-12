import type { Metadata } from "next";
import { posts } from "@/content/articles";
import { ArticleGrid, Banner } from "@/components/Page";
import { Cta, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Blog" };
export default function Blog() {
  return (<><Banner chip="Blog" title="Practical writing about selling" text="Short pieces on follow-up, pipeline, coaching and using AI carefully." />
    <Section><Heading title="Featured" /><div className="mt-10"><ArticleGrid items={posts.slice(0, 3)} base="/blog" /></div></Section>
    <Section tone="white"><Heading title="More articles" /><div className="mt-10"><ArticleGrid items={posts.slice(3)} base="/blog" /></div></Section><Cta /></>);
}
