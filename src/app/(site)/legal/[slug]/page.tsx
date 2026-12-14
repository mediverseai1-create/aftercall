import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { legal } from "@/content/articles";
import Link from "next/link";
import { Banner, Body } from "@/components/Page";
import { Section } from "@/components/sections";
export const generateStaticParams = () => Object.keys(legal).map((slug) => ({ slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return { title: legal[(await params).slug]?.title }; }
export default async function Legal({ params }: P) {
  const doc = legal[(await params).slug];
  if (!doc) notFound();
  return (<><Banner chip="Legal" title={doc.title} /><Section><Body source={doc.body} /><nav className="mx-auto mt-12 flex max-w-3xl flex-wrap gap-4 border-t border-line pt-6" aria-label="Other policies">{Object.entries(legal).map(([k, d]) => <Link key={k} href={`/legal/${k}`} className="font-semibold text-blue">{d.title}</Link>)}</nav></Section></>);
}
