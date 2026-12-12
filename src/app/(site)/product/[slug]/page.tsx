import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { features } from "@/content/features";
import { Band, Cards, Cta, Faq, Heading, Hero, Section, Stack, Steps } from "@/components/sections";
import { Visual } from "@/components/visuals";

export const generateStaticParams = () => features.map((f) => ({ slug: f.slug }));
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const f = features.find((x) => x.slug === slug);
  return f ? { title: f.name, description: f.text } : {};
}

const cards = (p: [string, string][]) => p.map(([title, text]) => ({ title, text }));

export default async function FeaturePage({ params }: P) {
  const { slug } = await params;
  const f = features.find((x) => x.slug === slug);
  if (!f) notFound();
  return (
    <>
      <Hero chip={f.name} title={f.title} text={f.text}><Visual kind={f.visual} /></Hero>
      <Band />
      <Section><Heading chip="Problem" title={f.problemTitle} /><div className="mt-12"><Cards cross items={cards(f.problems)} /></div></Section>
      <Section tone="white">
        <Heading chip="Solution" title={f.solutionTitle} text={f.solutionText} />
        <div className="mt-16"><Steps steps={f.steps.map(([title, text, visual]) => ({ title, text, visual }))} /></div>
      </Section>
      <Section tone="cream"><Heading title={f.detailTitle} /><div className="mt-12"><Cards items={cards(f.details)} /></div></Section>
      <Section><Heading chip="How it works" title={f.moreTitle} /><div className="mt-12"><Cards items={cards(f.more)} /></div></Section>
      <Section tone="white"><Heading title={`${f.name}: common questions`} /><div className="mt-10"><Faq items={f.faqs} /></div></Section>
      <Stack />
      <Cta />
    </>
  );
}
