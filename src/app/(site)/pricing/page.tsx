import Link from "next/link";
import type { Metadata } from "next";
import { Cards, Cta, Faq, Heading, Section } from "@/components/sections";
import { CREDIT_COST, PLAN_LIST } from "@/lib/plans";

export const metadata: Metadata = { title: "Pricing", description: "Flat monthly workspace plans for AfterCall." };

type Cell = boolean | string;
const table: [string, [string, Cell[]][]][] = [
  ["Context sources", [["Pasted and uploaded transcripts", [true, true, true, true]], ["Audio upload", [false, true, true, true]], ["CSV import", [true, true, true, true]], ["API ingestion", [false, false, true, true]]]],
  ["Limits", [["Processed calls per month", PLAN_LIST.map((p) => String(p.calls))], ["AI credits per month", PLAN_LIST.map((p) => p.credits.toLocaleString("en-US"))], ["Users", PLAN_LIST.map((p) => String(p.seats))]]],
  ["Automations", [["Summaries and tasks", [true, true, true, true]], ["Follow-up email drafts", [true, true, true, true]], ["Record suggestions", [true, true, true, true]], ["Ask AfterCall", [true, true, true, true]], ["Pre-meeting briefs", [true, true, true, true]], ["Coaching reviews and plays", [false, false, true, true]]]],
  ["Workspace", [["Custom templates", [false, true, true, true]], ["Collections", [false, false, true, true]], ["Slack delivery", [false, true, true, true]], ["Webhooks, API, MCP", [false, false, true, true]]]],
  ["Support", [["Help centre", [true, true, true, true]], ["Priority support", [false, false, false, true]], ["Data import help", [false, false, false, true]]]],
];
const mark = (c: Cell) => (c === true ? <span className="text-blue">✓</span> : c === false ? <span className="text-muted">—</span> : c);

export default function Pricing() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="grid-texture fade-grid absolute inset-y-0 right-0 w-1/2" />
        <div className="wrap relative py-16">
          <span className="chip-dark rounded-full text-xs uppercase">Pricing</span>
          <h1 className="h1 mt-4 lg:text-[48px]">Pay for the time you get back</h1>
          <p className="lead mt-4">One flat price per workspace each month. No setup fee and no add-on modules.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/signup" className="btn-ghost">Get started for free</Link><Link href="/contact" className="btn-white">Talk to us</Link></div>
        </div>
      </section>

      <Section>
        <div className="grid border border-line md:grid-cols-2 lg:grid-cols-4">
          {PLAN_LIST.map((p) => (
            <div key={p.id} className={`flex flex-col border-line p-6 md:border-r ${p.popular ? "bg-[#eef4ff] outline outline-1 outline-bright" : "bg-white"}`}>
              <h2 className="h3">{p.name} {p.popular && <span className="ml-2 rounded-full border border-bright px-2 py-0.5 align-middle font-sans text-[11px] text-blue">Most Popular</span>}</h2>
              <p className="mt-2 min-h-12 text-muted">{p.blurb}</p>
              <p className="serif mt-5 text-[42px]">${p.price}<span className="ml-2 font-sans text-xs text-muted">USD / month / workspace</span></p>
              <p className="text-xs text-muted">{p.credits.toLocaleString("en-US")} credits a month</p>
              <Link href={p.price ? `/signup?plan=${p.id}` : "/signup"} className={`${p.popular ? "btn-navy" : "btn-outline"} mt-5 w-full`}>{p.price ? `Choose ${p.name}` : "Get started for free"}</Link>
              <ul className="mt-6 space-y-3 border-t border-line pt-5">{p.features.map((f) => <li key={f} className="flex gap-2.5"><span className="text-[#f79009]">✓</span>{f}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-muted">Payments are handled by Stripe. A paid plan switches on once Stripe confirms the payment.</p>

        <details className="mt-10">
          <summary className="btn-outline mx-auto flex w-fit list-none">Compare plans ▾</summary>
          <div className="mt-8 overflow-x-auto bg-white">
            <table className="table-a min-w-[720px]">
              <thead className="bg-white"><tr><th>Feature</th>{PLAN_LIST.map((p) => <th key={p.id}>{p.name} · ${p.price}</th>)}</tr></thead>
              {table.map(([group, rows]) => (
                <tbody key={group}>
                  <tr><td colSpan={5} className="bg-cream font-semibold">{group}</td></tr>
                  {rows.map(([label, cells]) => <tr key={label}><td>{label}</td>{cells.map((c, i) => <td key={i}>{mark(c)}</td>)}</tr>)}
                </tbody>
              ))}
            </table>
          </div>
        </details>
      </Section>

      <Section tone="white">
        <Heading title="Included on every plan" />
        <div className="mt-12"><Cards cols={4} items={[
          { title: "Call summaries", text: "A consistent recap for each call you add." }, { title: "Email drafts", text: "Follow-ups written from what was said." },
          { title: "Tasks", text: "Promises captured with owners and dates." }, { title: "Record suggestions", text: "Field updates with quotes, applied on approval." },
          { title: "Ask AfterCall", text: "Questions answered from your deal history." }, { title: "Pre-meeting briefs", text: "A one-page catch-up before the next call." },
          { title: "Pipeline", text: "Board, table and computed totals." }, { title: "CSV in and out", text: "Your data stays portable." },
        ]} /></div>
      </Section>

      <Section tone="cream">
        <Heading chip="AI credits" title="How do credits work?" text="Things you ask for use credits. Work AfterCall does automatically when a call is processed does not." />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="card p-7"><h3 className="h3">Uses credits</h3><ul className="mt-4 space-y-2">{[["Ask AfterCall question", CREDIT_COST.ask], ["Pre-meeting brief", CREDIT_COST.brief], ["Coaching review", CREDIT_COST.coaching], ["Next-move plan", CREDIT_COST.play], ["Business case", CREDIT_COST.business_case], ["Email rewrite", CREDIT_COST.rewrite]].map(([a, b]) => <li key={a} className="flex justify-between border-b border-line pb-2"><span>{a}</span><b>{b}</b></li>)}</ul></div>
          <div className="card p-7"><h3 className="h3">Does not use credits</h3><ul className="mt-4 space-y-2">{["Call summaries", "First follow-up draft per call", "Task capture", "Record suggestions", "Pipeline and analytics"].map((x) => <li key={x} className="border-b border-line pb-2">{x}</li>)}</ul></div>
        </div>
      </Section>

      <Section>
        <Heading title="Already recording calls elsewhere?" text="Keep your recorder and feed AfterCall the transcript, or replace your note-taker if audio upload is enough." />
        <div className="mt-8 text-center"><Link href="/compare" className="btn-outline">See comparisons</Link></div>
      </Section>

      <Section tone="white">
        <Heading chip="FAQ" title="Frequently asked questions" />
        <div className="mt-10"><Faq items={[
          ["Is the price per user?", "No. It is per workspace, with a user limit for each plan."],
          ["How do I upgrade?", "Choose a plan from the Billing page. You pay through a Stripe link and the plan activates when Stripe notifies us."],
          ["What happens if I run out of credits?", "Credit-based actions pause until the next month or an upgrade. Your data stays available."],
          ["Do unused credits roll over?", "No, they reset on the first of each month."],
          ["Is there annual billing?", "Not yet. Plans are monthly."],
          ["How do I cancel?", "Contact us or use the link in your Stripe receipt. You move to Free when the subscription ends."],
        ]} /></div>
      </Section>
      <Cta />
    </>
  );
}
