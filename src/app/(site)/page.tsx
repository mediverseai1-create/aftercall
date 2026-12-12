import Link from "next/link";
import { Actions, Band, Cta, Heading, Hero, Rows, Section, Stack, type RowData } from "@/components/sections";
import Tabs from "@/components/Tabs";
import { HeroVisual } from "@/components/visuals";

const rows: RowData[] = [
  { chip: "CRM", visual: "crm", title: "Keep deal records current without nagging anyone", text: "After each call AfterCall proposes updates to the deal, account and contacts, with the sentence that supports each one. You approve them in a click. Good data stops depending on who had a free evening.", ticks: ["Updates deals, accounts and contacts", "Every suggestion shows its evidence", "Export or webhook into your CRM"], example: "What changed on the Northwind deal since last Tuesday?" },
  { chip: "Visibility", visual: "ask", title: "See where each deal actually stands", text: "Every transcript you add becomes part of a searchable history. Ask about buyers, blockers, risk, pipeline or your own habits, and get an answer that points back to the calls behind it.", ticks: ["Ask questions in everyday language", "Answers cite the calls they used", "Save the prompts you repeat"], example: "Which open deals have no agreed next step?" },
  { chip: "Execution", visual: "email", title: "Clear the admin that slows your deals down", text: "The recap, the follow-up email, the task list and the brief for next time are drafted while the call is still fresh. You read, adjust and send from your own inbox.", ticks: ["Drafts in the tone you describe", "Your own summary and email templates", "Tasks created from what was promised"], example: "Write a short follow-up that answers the pricing question." },
  { chip: "Judgement", visual: "play", title: "Choose the next move with more to go on", text: "AfterCall compares a live deal with the ones you have already won and lost, then suggests who to involve, what to resolve and where your time is best spent this week.", ticks: ["Learns from closed-won and closed-lost", "Flags single-threaded and stalled deals", "Turns patterns into repeatable plays"], example: "What did we do differently on the deals we won?" },
];

export default function Home() {
  return (
    <>
      <Hero chip="The call ends. The follow-through starts." title="Sell more, type a lot less." accent="Move deals on facts, not hunches."
        text="AfterCall takes on the chores that pile up after meetings, like record updates, follow-up emails, proposals and recaps, and remembers past deals so it can show you what matters, what has moved and where to act in the ones still open.">
        <HeroVisual />
      </Hero>
      <Band />

      <section className="bg-cream py-16 lg:py-24">
        <div className="wrap">
          <Heading title="Deals go quiet in the gap" accent="between calls and admin" text="Reps get hours back, leaders see risk sooner, and what one person learns is there for everyone, so fewer good opportunities drift away unnoticed." />
          <div className="mt-20"><Rows rows={rows} /></div>
          <div className="mt-16 flex justify-center"><Actions dark={false} /></div>
        </div>
      </section>

      <Section>
        <Heading title="One call in, the follow-through done" text="Here is what a single conversation turns into. Pick an output to see it." />
        <div className="mt-12">
          <Tabs tabs={[
            { name: "Summary", title: "A recap you can read in half a minute", text: "Outcome, pains, objections, people and next steps, laid out the same way every time.", points: ["Works with MEDDPICC, BANT or your own headings", "Editable before you share it"], visual: "summary", href: "/product/summaries" },
            { name: "Email", title: "The follow-up, already drafted", text: "Written from what was said, including the promises you made.", points: ["Pick a tone and length", "Reusable templates"], visual: "email", href: "/product/follow-up-emails" },
            { name: "Records", title: "Field updates waiting for a yes", text: "Budget, timing, decision process and next step, each with the quote behind it.", points: ["Approve or reject one by one", "Nothing is overwritten silently"], visual: "crm", href: "/product/crm-autofill" },
            { name: "Next moves", title: "Advice grounded in this deal", text: "Gaps and risks ranked by how much they matter right now.", points: ["Single-thread and stall warnings", "Tasks you can add in one click"], visual: "play", href: "/product/sales-plays" },
            { name: "Pipeline", title: "The whole board, up to date", text: "Stages, amounts and activity in one view, with totals calculated from your records.", points: ["Weighted and open value", "Drill into any deal"], visual: "pipeline", href: "/product/deal-pipeline" },
          ]} />
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[["From transcript to follow-up in one sitting", "/walkthroughs/first-follow-up"], ["How to inspect a stalled deal before the forecast call", "/walkthroughs/stalled-deal"]].map(([t, h]) => (
            <Link key={h} href={h} className="card flex items-center justify-between gap-4 hover:bg-cream"><span><span className="chip">Walkthrough · illustrative</span><span className="mt-2 block text-base font-semibold">{t}</span></span><span className="font-semibold text-blue">Details →</span></Link>
          ))}
        </div>
      </Section>

      <Section tone="navy">
        <Heading dark title="Less admin. Fewer blind spots. For the whole team" />
        <div className="mt-12 grid border border-white/15 md:grid-cols-2">
          {[["Reps", "Give your hours to buyers instead of notes and forms.", "account-executives"], ["CROs and VPs", "Read the state of the pipeline without asking for another update.", "sales-leaders"], ["Sales managers", "Find where someone needs help without replaying every recording.", "sales-managers"], ["RevOps", "Fuller, more consistent data without one more tool to police.", "revops"]].map(([t, d, s]) => (
            <Link key={t} href={`/solutions/${s}`} className="group border-white/15 p-8 transition hover:bg-white/5 md:border md:-m-px">
              <h3 className="h3">{t}</h3>
              <div className="mt-2 flex items-end justify-between gap-6"><p className="max-w-sm leading-6 text-white/75">{d}</p><span className="shrink-0 text-xs font-semibold">Learn More <span className="inline-block transition group-hover:translate-x-1">→</span></span></div>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <Heading title="Three things people ask first" text="Short, straight answers." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[["Is this a call recorder?", "Not only. A recorder stops at the transcript. AfterCall keeps a memory of the deal, the pipeline and the rep, and acts on it.", "AfterCall vs Gong", "/compare/gong"], ["Can I just use a chatbot?", "You can, but it forgets your deals between chats. AfterCall supplies the history, the structure and the evidence each answer needs.", "AfterCall and Claude", "/compare/chatbots"], ["What makes it different?", "Numbers come from your records, not from the model. Every record change waits for your approval. Claims point back to a call.", "How the AI works", "/ai-sales-assistant"]].map(([q, a, l, h]) => (
            <div key={q} className="card bg-white p-7"><h3 className="h3">{q}</h3><p className="mt-3 leading-6 text-muted">{a}</p><Link href={h} className="mt-5 inline-block font-semibold text-blue">{l} →</Link></div>
          ))}
        </div>
      </Section>

      <Stack />
      <Cta />
    </>
  );
}
