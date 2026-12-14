// Competitor descriptions are deliberately general and should be re-checked before launch.
export type Compare = { slug: string; name: string; title: string; text: string; them: string; theyWin: string; weWin: string; rows: [string, string, string][] };

const rows = (them: string, a: string, b: string): [string, string, string][] => [
  ["Capture", "Transcript paste, caption files, audio upload", a],
  ["After the call", "Summary, record suggestions, tasks and email draft", b],
  ["Deal memory", "History across every call on a deal", `Varies; check what ${them} offers on your plan`],
  ["Record changes", "Proposed with evidence, applied on approval", "Varies by product and integration"],
  ["Pricing", "Published flat workspace plans", `See ${them}’s current pricing`],
  ["Meeting recording", "No bot; you bring the transcript or audio", "Check the current product"],
  ["Forecast figures", "Calculated from your records", "Varies by product"],
  ["Agent access", "API and MCP on Pro and Business", "Check the current product"],
];

export const comparisons: Compare[] = [
  { slug: "gong", name: "Gong", title: "AfterCall or Gong?", text: "Gong is an established revenue intelligence platform, widely used by larger teams. AfterCall is a smaller, flat-priced tool centred on the work that follows each call.", them: "A broad platform for recording and analysing sales activity, with a deep integration catalogue and mature management reporting.", theyWin: "You need automatic meeting recording, dialer coverage, native CRM sync and enterprise controls.", weWin: "You want summaries, follow-ups and record suggestions for a small team, at a published price, starting today.", rows: rows("Gong", "Meeting bot and dialer integrations", "Call analytics and follow-up features") },
  { slug: "fathom", name: "Fathom", title: "AfterCall or Fathom?", text: "Fathom is a popular AI notetaker. AfterCall starts where notes end, by keeping a picture of the whole deal.", them: "A notetaker that joins meetings, records and summarises them quickly.", theyWin: "You mainly want hands-off recording and tidy meeting notes.", weWin: "You want pipeline, deal risk, approvals on record changes and questions across many calls.", rows: rows("Fathom", "Meeting recorder", "Meeting notes and action items") },
  { slug: "fireflies", name: "Fireflies", title: "AfterCall or Fireflies?", text: "Fireflies records and transcribes meetings for any team. AfterCall is built around sales deals.", them: "A general meeting assistant that records, transcribes and searches conversations across a company.", theyWin: "You want recording for every department.", weWin: "You want qualification fields, deal inspection and sales follow-through. You can also upload Fireflies transcripts.", rows: rows("Fireflies", "Meeting recorder and uploads", "Meeting summaries and search") },
  { slug: "granola", name: "Granola", title: "AfterCall or Granola?", text: "Granola is a note-taking app that improves the notes you write. AfterCall is a shared record of deals.", them: "A personal notepad for meetings that blends your jottings with the transcript.", theyWin: "You like writing your own notes and want them tidied.", weWin: "You want a team pipeline, structured fields and follow-ups without taking notes.", rows: rows("Granola", "Device audio with your notes", "Enhanced meeting notes") },
  { slug: "chatbots", name: "General chatbots", title: "AfterCall or a general chatbot?", text: "Assistants such as Claude or ChatGPT are excellent writers. Without your deal history they can only work with what you paste in.", them: "A general-purpose assistant for writing, analysis and reasoning.", theyWin: "You need help with one-off writing and you are happy to supply all the context.", weWin: "You want the context kept, structured and permissioned, with totals computed from records. You can also connect agents through our MCP endpoint.", rows: rows("a chatbot", "Whatever you paste", "What you ask for in the chat") },
];
