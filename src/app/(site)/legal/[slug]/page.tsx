import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { legal } from "@/content/articles";
import { Banner, Body } from "@/components/Page";
import { Section } from "@/components/sections";
export const generateStaticParams = () => Object.keys(legal).map((slug) => ({ slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return { title: legal[(await params).slug]?.title }; }
export default async function Legal({ params }: P) {
  const doc = legal[(await params).slug];
  if (!doc) notFound();
  return (<><Banner chip="Legal" title={doc.title} /><Section><div id="cookies"><Body source={doc.body} /></div></Section></>);
}
