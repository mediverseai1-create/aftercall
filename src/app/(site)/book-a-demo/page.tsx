import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import { Band, Cards, Cta, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Demo" };
export default function Page() {
  return (<>
    <section className="bg-navy text-white"><div className="wrap grid gap-12 py-16 lg:grid-cols-2">
      <div><span className="chip-dark">Demo</span><h1 className="h1 mt-4">See AfterCall on your own kind of deal</h1><p className="lead mt-5 text-white/85">Every call captured, every follow-up drafted, every record suggestion backed by a quote. Tell us about your team and we will reply by email.</p>
        <ul className="mt-8 space-y-3">{["Bring a transcript and we will process it together", "Honest answers about what is missing", "No obligation"].map((t) => <li key={t}>✓ {t}</li>)}</ul></div>
      <div className="bg-white p-6 text-ink lg:p-8"><LeadForm kind="demo" cta="Request a demo" message="What do you sell, and what takes too long today?" /></div>
    </div></section>
    <Band />
    <Section><Heading title="More than a call recorder" /><div className="mt-10"><Cards items={[{ title: "Transcribe one call", text: "A recorder gives you the words." }, { title: "Understand the deal", text: "AfterCall keeps the history across calls." }, { title: "Do the follow-through", text: "Drafts, tasks and record updates." }]} /></div></Section>
    <Section tone="white"><Heading title="What you get" /><div className="mt-10"><Cards cols={4} items={[{ title: "Ask", text: "Questions with citations." }, { title: "Summaries", text: "Consistent recaps." }, { title: "Briefs", text: "Preparation in a page." }, { title: "Emails", text: "Drafts in your tone." }, { title: "Tasks", text: "Nothing forgotten." }, { title: "Autofill", text: "Approved updates." }, { title: "Pipeline", text: "Computed totals." }, { title: "API and MCP", text: "Connect your tools." }]} /></div></Section>
    <Cta />
  </>);
}
