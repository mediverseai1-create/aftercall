const T: [string, string, string][] = [
  ["Email", "Discovery recap", "Thank them, restate the problem in their words, list what each side will do with dates, and confirm the next meeting. Under 150 words."],
  ["Email", "Quiet thread nudge", "Refer to the last agreed step, add one useful item, and ask a question that can be answered in a line."],
  ["Email", "Proposal cover", "Summarize the scope discussed, what is excluded, price as stated, and the decision date they gave."],
  ["Prompt", "Qualification gaps", "List each MEDDPICC item for this deal with evidence. Mark anything without a quote as unknown."],
  ["Prompt", "Pre-call agenda", "Give me a three-item agenda based on open questions and unfinished commitments."],
  ["Prompt", "Objection review", "Which objections are unresolved, who raised them and what have we said so far?"],
  ["Prompt", "Loss review", "What signals appeared before this deal was lost, and when was the first one?"],
  ["Summary", "Discovery", "Outcome; pains; current process; people; budget; timeline; next steps."],
  ["Summary", "Demo", "What was shown; reactions; questions; objections; follow-ups."],
  ["Summary", "Handoff", "Goals; success criteria; promises made; risks; contacts."],
  ["Email", "Meeting confirmation", "Confirm time and attendees, give a three-line agenda and ask what they most want covered."],
  ["Email", "After a demo", "Name what they reacted to, answer anything left open and propose the next step with a date."],
  ["Email", "Bringing in a second contact", "Ask your contact who else is affected, and offer a short session designed for that person."],
  ["Email", "Closing the loop", "State that you will stop following up, summarize where the deal stood and make it easy to restart."],
  ["Email", "Handoff introduction", "Introduce the success lead, restate the goals and list what happens in the first two weeks."],
  ["Prompt", "Deal health", "What is the evidence that this deal will close, and what is the evidence against?"],
  ["Prompt", "Promises made", "List everything we committed to on this deal, with the call and whether it is done."],
  ["Prompt", "Timing", "What has the buyer said about dates and deadlines? Quote them."],
  ["Prompt", "Stakeholder map", "Who is involved, what does each care about and who have we never spoken to?"],
  ["Prompt", "Week ahead", "Which open deals have no next step, and what would you suggest for each?"],
  ["Summary", "Qualification", "Metrics; economic buyer; decision criteria; decision process; paper process; pain; champion; competition."],
  ["Summary", "Negotiation", "Terms raised; concessions asked; concessions offered; approvals needed; date."],
  ["Summary", "Renewal check-in", "Outcomes achieved; problems; usage; changes on their side; renewal risk; actions."],
  ["Summary", "Internal review", "Decision taken; reasons; owner; follow-ups."],
];

export default function TemplateBrowser() {
  return (
    <div className="space-y-14">
      {["Email", "Prompt", "Summary"].map((c) => (
        <div key={c}>
          <h2 className="h2">{c} templates</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {T.filter(([k]) => k === c).map(([, n, b]) => (
              <div key={n} className="card p-6"><h3 className="h3">{n}</h3><p className="mt-2 leading-6 text-muted">{b}</p></div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
