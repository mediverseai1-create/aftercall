"use client";
import { useState } from "react";

const T: [string, string, string][] = [
  ["Email", "Discovery recap", "Thank them, restate the problem in their words, list what each side will do with dates, and confirm the next meeting. Under 150 words."],
  ["Email", "Quiet thread nudge", "Refer to the last agreed step, add one useful item, and ask a question that can be answered in a line."],
  ["Email", "Proposal cover", "Summarise the scope discussed, what is excluded, price as stated, and the decision date they gave."],
  ["Prompt", "Qualification gaps", "List each MEDDPICC item for this deal with evidence. Mark anything without a quote as unknown."],
  ["Prompt", "Pre-call agenda", "Give me a three-item agenda based on open questions and unfinished commitments."],
  ["Prompt", "Objection review", "Which objections are unresolved, who raised them and what have we said so far?"],
  ["Prompt", "Loss review", "What signals appeared before this deal was lost, and when was the first one?"],
  ["Summary", "Discovery", "Outcome; pains; current process; people; budget; timeline; next steps."],
  ["Summary", "Demo", "What was shown; reactions; questions; objections; follow-ups."],
  ["Summary", "Handoff", "Goals; success criteria; promises made; risks; contacts."],
];

export default function TemplateBrowser() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [copied, setCopied] = useState("");
  const list = T.filter(([c, n, b]) => (cat === "All" || c === cat) && (n + b).toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {["All", "Email", "Prompt", "Summary"].map((c) => <button key={c} onClick={() => setCat(c)} className={`cursor-pointer border px-4 py-2 ${cat === c ? "border-navy bg-navy text-white" : "border-line bg-white"}`}>{c}</button>)}
        <input className="field ml-auto max-w-xs" placeholder="Search templates" aria-label="Search templates" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {list.map(([c, n, b]) => (
          <div key={n} className="card flex flex-col p-6"><span className="chip w-fit">{c}</span><h3 className="h3 mt-3">{n}</h3><p className="mt-2 flex-1 leading-6 text-muted">{b}</p>
            <button className="btn-outline mt-4" onClick={async () => { await navigator.clipboard.writeText(b); setCopied(n); }}>{copied === n ? "Copied" : "Copy"}</button></div>
        ))}
        {!list.length && <p className="text-muted">No templates match.</p>}
      </div>
    </div>
  );
}
