import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { features } from "@/content/features";
import { Band, Cards, Cta, Faq, Heading, Hero, Section, Stack, Steps } from "@/components/sections";
import { Visual } from "@/components/visuals";
import Tabs from "@/components/Tabs";
import { extras } from "@/content/featureExtras";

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
  const x = extras[f.slug];
  const related = features.filter((o) => o.group === f.group && o.slug !== f.slug).slice(0, 3);
  return (
    <>
      <Hero chip={f.name} title={f.title} text={f.text}><Visual kind={f.visual} /></Hero>
      <Band />
      <Section><Heading chip="Problem" title={f.problemTitle} /><div className="mt-12"><Cards cross items={cards(f.problems)} /></div></Section>
      <Section tone="white">
        <Heading chip="Solution" title={f.solutionTitle} text={f.solutionText} />
        <div className="mt-16"><Steps steps={f.steps.map(([title, text, visual]) => ({ title, text, visual }))} /></div>
      </Section>
      <Section>
        <Heading chip="In practice" title={x.scenarioTitle} />
        <div className="mt-12"><Tabs key={f.slug} tabs={x.scenarios.map(([name, title, text, points, visual]) => ({ name, title, text, points, visual }))} /></div>
      </Section>
      <Section tone="white">
        <Heading title="Before and after" text="The same job, done by hand and with AfterCall." />
        <div className="mx-auto mt-10 max-w-4xl overflow-x-auto"><table className="table-a min-w-[560px]"><thead><tr><th>Moment</th><th>By hand</th><th>With AfterCall</th></tr></thead>
          <tbody>{x.compare.map(([a, b, c]) => <tr key={a}><td className="font-semibold">{a}</td><td className="text-muted">{b}</td><td>{c}</td></tr>)}</tbody></table></div>
      </Section>
      <Section tone="cream"><Heading title={f.detailTitle} /><div className="mt-12"><Cards items={cards(f.details)} /></div></Section>
      <Section><Heading chip="How it works" title={f.moreTitle} /><div className="mt-12"><Cards items={cards(f.more)} /></div></Section>
      <Section tone="navy">
        <Heading dark title="Get more out of it" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">{x.tips.map(([t, d]) => <div key={t} className="border border-white/15 p-7"><h3 className="h3">{t}</h3><p className="mt-2 leading-6 text-white/75">{d}</p></div>)}</div>
      </Section>
      <Section><Heading title={`More in ${f.group.toLowerCase()}`} /><div className="mt-10"><Cards items={related.map((o) => ({ title: o.name, text: o.text, href: `/product/${o.slug}` }))} /></div></Section>
      <Section tone="white"><Heading title={`${f.name}: common questions`} /><div className="mt-10"><Faq items={f.faqs} /></div></Section>
      <Stack />
      <Cta />
    </>
  );
}
