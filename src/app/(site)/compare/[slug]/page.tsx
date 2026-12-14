import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { comparisons } from "@/content/compare";
import { Band, Cards, Cta, Faq, Heading, Hero, Section, Steps } from "@/components/sections";

export const generateStaticParams = () => comparisons.map((f) => ({ slug: f.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const c = comparisons.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.text } : {};
}

export default async function ComparePage({ params }: P) {
  const { slug } = await params;
  const c = comparisons.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <>
      <Hero chip="Comparison" title={c.title} text={c.text} />
      <Band />
      <Section><div className="grid gap-5 md:grid-cols-2">
        <div className="card p-8"><h2 className="h3">What is AfterCall?</h2><p className="mt-3 leading-7 text-muted">A post-call assistant: it turns conversations into summaries, suggested record updates, tasks and drafts, and keeps a searchable history of every deal.</p></div>
        <div className="card p-8"><h2 className="h3">What is {c.name}?</h2><p className="mt-3 leading-7 text-muted">{c.them}</p></div>
      </div></Section>
      <Section tone="white">
        <Heading title="Side by side" text={`General description of ${c.name}. Products change, so confirm details with the vendor.`} />
        <div className="mt-10 overflow-x-auto"><table className="table-a min-w-[640px]"><thead><tr><th></th><th>AfterCall</th><th>{c.name}</th></tr></thead>
          <tbody>{c.rows.map(([a, b, d]) => <tr key={a}><td className="font-semibold">{a}</td><td>{b}</td><td className="text-muted">{d}</td></tr>)}</tbody></table></div>
      </Section>
      <Section tone="cream">
        <Heading title="How the two approaches differ" />
        <div className="mt-14"><Steps steps={[{ title: "Start from the deal", text: "Every call attaches to an opportunity, so answers account for what came before.", visual: "pipeline" }, { title: "Propose, then apply", text: "Changes to your records wait for a yes, with the quote shown.", visual: "crm" }, { title: "Finish the follow-through", text: "Email, tasks and brief are drafted from the same source.", visual: "email" }]} /></div>
      </Section>
      <Section><Heading title="Which should you choose?" /><div className="mt-10"><Cards cols={2} items={[{ title: `${c.name} may suit you if`, text: c.theyWin }, { title: "AfterCall may suit you if", text: c.weWin }]} /></div></Section>
      <Section tone="white"><Heading title="Before you decide" text={`Questions worth putting to both AfterCall and ${c.name}.`} /><div className="mt-10"><Cards items={[{ title: "How does a call get in?", text: "Automatic recording, upload or paste. Pick the one your buyers will accept." }, { title: "Who can change records?", text: "Ask whether values are written automatically or wait for approval." }, { title: "What happens if you leave?", text: "Check which data you can export and how deletion works." }]} /></div></Section>
      <Section><Heading title="Other comparisons" /><div className="mt-10"><Cards items={comparisons.filter((o) => o.slug !== c.slug).map((o) => ({ title: o.title, text: o.text, href: `/compare/${o.slug}` }))} /></div></Section>
      <Section tone="white"><Heading title="Switching or using both" /><div className="mt-10"><Faq items={[["Can I use both?", `Yes. If ${c.name} gives you a transcript, paste or upload it into AfterCall.`], ["Can I bring existing deals?", "Import accounts and deals from CSV."], ["Is there a contract?", "Plans are monthly. You can cancel through the payment provider or by contacting us."]]} /></div></Section>
      <Cta />
    </>
  );
}
