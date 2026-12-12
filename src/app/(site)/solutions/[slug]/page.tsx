import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { solutions } from "@/content/solutions";
import { Band, Cards, Cta, Heading, Hero, Rows, Section, Stack } from "@/components/sections";
import { Visual } from "@/components/visuals";

export const generateStaticParams = () => solutions.map((f) => ({ slug: f.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  return s ? { title: s.name, description: s.text } : {};
}

export default async function SolutionPage({ params }: P) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <Hero chip={s.name} title={s.title} text={s.text}><Visual kind={s.rows[0][4]} /></Hero>
      <Band />
      <Section tone="cream">
        <Heading title={s.heading} />
        <div className="mt-20"><Rows rows={s.rows.map(([chip, title, text, ticks, visual]) => ({ chip, title, text, ticks, visual }))} /></div>
      </Section>
      <Section><Heading title={`Also useful for ${s.name.toLowerCase()}`} /><div className="mt-12"><Cards items={s.quick.map(([title, text]) => ({ title, text }))} /></div></Section>
      <Stack />
      <Cta />
    </>
  );
}
