import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { walkthroughs as items } from "@/content/articles";
import { ArticleGrid, Banner, Body } from "@/components/Page";
import { Cta, Heading, Section } from "@/components/sections";

export const generateStaticParams = () => items.map((a) => ({ slug: a.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const a = items.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.summary } : {};
}
export default async function ArticlePage({ params }: P) {
  const { slug } = await params;
  const a = items.find((x) => x.slug === slug);
  if (!a) notFound();
  return (<><Banner chip={a.tag} title={a.title} text={a.summary} />
    <Section><Body source={a.body} /><p className="mt-10 text-center"><Link href="/walkthroughs" className="font-semibold text-blue">← All walkthroughs</Link></p></Section>
    <Section tone="white"><Heading title="Read next" /><div className="mt-10"><ArticleGrid items={items.filter((x) => x.slug !== a.slug).slice(0, 3)} base="/walkthroughs" /></div></Section><Cta /></>);
}
