import Link from "next/link";
import { Actions, Band, Cta, Heading, Hero, Rows, Section, Stack, type RowData } from "@/components/sections";
import Tabs from "@/components/Tabs";
import { HeroVisual } from "@/components/visuals";

const rows: RowData[] = [
  { chip: "Automate", visual: "crm", title: "Keep every deal record current, automatically", text: "After each call the AI proposes updates to the deal, account and contacts, with the exact sentence that supports each one. Teams approve in a click, so forecasts rest on complete data without manual entry.", ticks: ["Updates deals, accounts and contacts", "Every change shows its evidence", "Export or webhook into your CRM"], example: "What changed on the Northwind deal since last Tuesday?" },
  { chip: "Analyze", visual: "ask", title: "See where each deal stands, backed by the conversations", text: "Every transcript joins a searchable deal history. Ask about buyers, blockers, risk or pipeline and receive an answer that cites the calls behind it, so leaders decide on evidence.", ticks: ["Ask in plain language", "Answers cite the calls they used", "Save the questions you repeat"], example: "Which open deals have no agreed next step?" },
  { chip: "Execute", visual: "email", title: "Cut post-call admin to near zero", text: "The recap, follow-up email, task list and next-meeting brief are generated while the call is fresh. Reps recover selling hours and buyers hear back faster.", ticks: ["Drafts in your team's tone", "Custom summary and email templates", "Tasks created from what was promised"], example: "Write a short follow-up that answers the pricing question." },
  { chip: "Decide", visual: "play", title: "Know the next move on every open deal", text: "AfterCall compares each live deal with your closed-won and closed-lost history, then ranks who to involve, what to resolve and where this week's effort pays back most.", ticks: ["Learns from closed-won and closed-lost", "Flags single-threaded and stalled deals", "Turns winning patterns into team plays"], example: "What did we do differently on the deals we won?" },
];

export default function Home() {
  return (
    <>
      <Hero chip="AI-native revenue platform for B2B teams" title="AI that runs the work after every sales call." accent="Decisions made on evidence."
        text="AfterCall analyzes every B2B sales conversation, identifies deals at risk of stalling, decides the next move and automates the follow-through: record updates, emails, tasks and briefs. Revenue teams recover selling time and see risk a full cycle sooner.">
        <HeroVisual />
      </Hero>
      <Band />

      <section className="bg-cream py-16 lg:py-24">
        <div className="wrap">
          <Heading title="Revenue leaks in the gap" accent="between the call and the record" text="Context is lost, follow-ups slip and risk stays invisible until the forecast call. AfterCall closes that gap with AI that works on every conversation, for every rep, every day." />
          <div className="mt-20"><Rows rows={rows} /></div>
          <div className="mt-16 flex justify-center"><Actions dark={false} /></div>
        </div>
      </section>

      <Section>
        <Heading title="One conversation in. Five business outputs out." text="Select an output to see what the AI produces from a single call." />
        <div className="mt-12">
          <Tabs tabs={[
            { name: "Summary", title: "A recap you can read in half a minute", text: "Outcome, pains, objections, people and next steps, laid out the same way every time.", points: ["Works with MEDDPICC, BANT or your own headings", "Editable before you share it"], visual: "summary", href: "/product/summaries" },
            { name: "Email", title: "The follow-up, already drafted", text: "Written from what was said, including the promises you made.", points: ["Pick a tone and length", "Reusable templates"], visual: "email", href: "/product/follow-up-emails" },
            { name: "Records", title: "Field updates waiting for a yes", text: "Budget, timing, decision process and next step, each with the quote behind it.", points: ["Approve or reject one by one", "Nothing is overwritten silently"], visual: "crm", href: "/product/crm-autofill" },
            { name: "Next moves", title: "Advice grounded in this deal", text: "Gaps and risks ranked by how much they matter right now.", points: ["Single-thread and stall warnings", "Tasks you can add in one click"], visual: "play", href: "/product/sales-plays" },
            { name: "Pipeline", title: "The whole board, up to date", text: "Stages, amounts and activity in one view, with totals calculated from your records.", points: ["Weighted and open value", "Drill into any deal"], visual: "pipeline", href: "/product/deal-pipeline" },
          ]} />
        </div>
      </Section>

      <Section tone="navy">
        <Heading dark title="One AI engine for every role in the revenue organization" />
        <div className="mt-12 grid border border-white/15 md:grid-cols-2">
          {[["Account executives", "Recover hours every week from recaps, emails and record updates.", "account-executives"], ["CROs and sales leaders", "Read pipeline risk from evidence, not status updates.", "sales-leaders"], ["Sales managers", "Find the deals and calls that need intervention without replaying recordings.", "sales-managers"], ["RevOps", "Complete, consistent revenue data captured at the source.", "revops"]].map(([t, d, s]) => (
            <Link key={t} href={`/solutions/${s}`} className="group border-white/15 p-8 transition hover:bg-white/5 md:border md:-m-px">
              <h3 className="h3">{t}</h3>
              <div className="mt-2 flex items-end justify-between gap-6"><p className="max-w-sm leading-6 text-white/75">{d}</p><span className="shrink-0 text-xs font-semibold"><span className="inline-block transition group-hover:translate-x-1">→</span></span></div>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <Heading title="What separates an AI revenue platform from a recorder" text="Three design decisions that make the output trustworthy." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[["It acts on the conversation", "A recorder stops at the transcript. AfterCall keeps a memory of each deal, the pipeline and the rep, then analyzes it and acts.", "AfterCall and Gong", "/compare/gong"], ["It brings the context a chatbot lacks", "General assistants forget your deals between chats. AfterCall supplies the history, structure and evidence behind each answer.", "AfterCall and general chatbots", "/compare/chatbots"], ["It keeps numbers and control in your hands", "Totals come from your records, not from a model. Every record change waits for approval. Every claim points to a call.", "How the AI works", "/ai-sales-assistant"]].map(([q, a, l, h]) => (
            <div key={q} className="card bg-white p-7"><h3 className="h3">{q}</h3><p className="mt-3 leading-6 text-muted">{a}</p><Link href={h} className="mt-5 inline-block font-semibold text-blue">{l} →</Link></div>
          ))}
        </div>
      </Section>

      <Stack />
      <Cta />
    </>
  );
}
