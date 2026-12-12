// Original product illustrations drawn in HTML/CSS. All names and figures shown are sample data.
import React from "react";

export function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-md bg-white text-ink shadow-xl">
      <div className="flex items-center gap-1.5 bg-navy-2 px-3 py-2">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => <i key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}
        <span className="ml-3 truncate text-[11px] text-white/80">{title}</span>
        <span className="ml-auto rounded bg-white/15 px-1.5 text-[10px] text-white">Sample data</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

const Pill = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full border border-[#c9c2f5] px-3 py-1.5 text-[11px] font-medium">{children}</span>
);

export function HeroVisual() {
  return (
    <div className="bg-sky pl-6 pt-6 sm:pl-9 sm:pt-9">
      <div className="bg-white px-4 pb-14 pt-12 text-ink sm:px-9">
        <div className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-[#ecebfd] text-[#4b3fd1]">✦</div>
        <p className="mt-3 text-center text-lg font-semibold">Good morning, Priya</p>
        <div className="mt-5 rounded-lg border border-[#c9c2f5] p-3 shadow-[0_6px_24px_rgb(75_63_209/.12)]">
          <p className="text-xs text-muted">Ask AfterCall about any call, deal or follow-up</p>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-[10px] text-muted">
            <span className="rounded bg-cream px-2 py-1">@ Add context</span>
            <span className="rounded bg-cream px-2 py-1">Saved prompts</span>
            <span className="rounded bg-cream px-2 py-1">Add transcript</span>
            <span className="ml-auto grid h-7 w-7 place-items-center rounded bg-bright text-white">↑</span>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Pill>✉ Draft follow-up</Pill><Pill>▤ Prep my next call</Pill><Pill>◎ Check deal risk</Pill><Pill>⚡ Update records</Pill>
        </div>
      </div>
    </div>
  );
}

function CrmMock() {
  const rows = [["Budget", "$42,000 approved for Q2", "“we have forty-two set aside”"], ["Decision maker", "Dana Reyes, VP Operations", "“Dana signs anything over 25k”"], ["Next step", "Security review, Thu 14th", "“send the questionnaire first”"], ["Competitor", "Spreadsheet + in-house tool", "“we built something ourselves”"]];
  return (
    <Window title="Northwind Freight · discovery call">
      <p className="text-xs font-semibold">4 field updates ready to approve</p>
      <ul className="mt-3 divide-y divide-line">
        {rows.map(([f, v, q]) => (
          <li key={f} className="flex items-start gap-3 py-2.5">
            <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#12b76a] text-[10px] text-white">✓</span>
            <span className="w-24 shrink-0 text-[11px] text-muted">{f}</span>
            <span className="min-w-0"><span className="block text-xs font-medium">{v}</span><span className="block text-[11px] text-muted">{q}</span></span>
          </li>
        ))}
      </ul>
    </Window>
  );
}

function AskMock() {
  return (
    <Window title="Ask AfterCall">
      <div className="ml-auto w-fit max-w-[80%] rounded-lg bg-cream p-3 text-xs">Which deals could slip this month, and why?</div>
      <div className="mt-4 rounded-lg border border-line p-3">
        <p className="text-sm font-semibold">3 open deals need attention</p>
        {[["Northwind Freight", "No meeting booked after security review"], ["Cobalt Labs", "Champion has not replied in 12 days"], ["Harbor & Pine", "Budget owner never joined a call"]].map(([d, r], i) => (
          <p key={d} className="mt-2 text-xs"><b>{d}</b>: {r} <sup className="text-bright">[{i + 1}]</sup></p>
        ))}
        <p className="mt-3 text-[11px] text-muted">Each citation opens the call it came from.</p>
      </div>
    </Window>
  );
}

function EmailMock() {
  return (
    <Window title="Follow-up draft">
      <p className="text-[11px] text-muted">To: dana@northwind.example</p>
      <p className="mt-1 border-b border-line pb-2 text-xs font-semibold">Questionnaire and Thursday’s review</p>
      <p className="mt-3 text-xs leading-5">Hi Dana,<br />Thanks for walking me through how dispatch handles exceptions today. As agreed, I will send the security questionnaire this afternoon so your team has it before Thursday.</p>
      <p className="mt-2 text-xs leading-5">You mentioned March is the busy window, so I have pencilled onboarding for mid-February.</p>
      <div className="mt-4 flex gap-2"><span className="rounded bg-navy px-3 py-1.5 text-[11px] text-white">Copy</span><span className="rounded border border-line px-3 py-1.5 text-[11px]">Shorter</span><span className="rounded border border-line px-3 py-1.5 text-[11px]">Edit</span></div>
    </Window>
  );
}

function PlayMock() {
  return (
    <Window title="Next best moves · Cobalt Labs">
      {[["Bring in a second contact", "Only one person has joined your calls.", "High"], ["Answer the integration question", "Asked twice, not yet resolved.", "High"], ["Agree a decision date", "No timeline has been stated.", "Medium"]].map(([t, d, p]) => (
        <div key={t} className="mb-3 flex items-start justify-between gap-3 rounded border border-line p-3 last:mb-0">
          <div><p className="text-xs font-semibold">{t}</p><p className="mt-1 text-[11px] text-muted">{d}</p></div>
          <span className={`rounded px-2 py-0.5 text-[10px] ${p === "High" ? "bg-[#fee4e2] text-[#b42318]" : "bg-cream"}`}>{p}</span>
        </div>
      ))}
    </Window>
  );
}

function PipelineMock() {
  return (
    <Window title="Pipeline">
      <div className="grid grid-cols-3 gap-2">
        {[["Discovery", ["Harbor & Pine", "Lumen Co"]], ["Evaluation", ["Northwind", "Cobalt Labs"]], ["Proposal", ["Atlas Clinics"]]].map(([s, d]) => (
          <div key={s as string} className="rounded bg-cream p-2">
            <p className="text-[10px] font-semibold uppercase text-muted">{s}</p>
            {(d as string[]).map((n, i) => <div key={n} className="mt-2 rounded bg-white p-2 shadow-sm"><p className="text-[11px] font-medium">{n}</p><div className="mt-2 h-1 rounded bg-line"><div className="h-1 rounded bg-bright" style={{ width: `${45 + i * 30}%` }} /></div></div>)}
          </div>
        ))}
      </div>
    </Window>
  );
}

function SummaryMock() {
  return (
    <Window title="Call summary · 32 minutes">
      {[["Outcome", "Buyer wants a two-week pilot with the dispatch team."], ["Pain points", "Exceptions are tracked in three places; month-end takes four days."], ["Objections", "Worried about retraining night shift."], ["Next steps", "Send questionnaire (you). Confirm pilot users (Dana)."]].map(([h, t]) => (
        <div key={h} className="mb-3 last:mb-0"><p className="text-[10px] font-semibold uppercase tracking-wide text-blue">{h}</p><p className="mt-0.5 text-xs leading-5">{t}</p></div>
      ))}
    </Window>
  );
}

export type VisualKind = "crm" | "ask" | "email" | "play" | "pipeline" | "summary";
export function Visual({ kind }: { kind: VisualKind }) {
  const V = { crm: CrmMock, ask: AskMock, email: EmailMock, play: PlayMock, pipeline: PipelineMock, summary: SummaryMock }[kind];
  return <div className="bg-navy p-5 grid-texture sm:p-9"><V /></div>;
}
