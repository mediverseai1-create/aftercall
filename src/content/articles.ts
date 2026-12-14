// Blog posts, walkthroughs, legal pages and glossary. Body format: "## " heading, "- " bullet, blank line separated.
import { moreFaqs, moreGlossary, morePlaybook, morePosts, moreWalkthroughs } from "./articlesMore";
import { moreLegal } from "./legalMore";

export type Article = { slug: string; title: string; tag: string; summary: string; body: string };

export const posts: Article[] = [
  { slug: "follow-up-within-the-hour", tag: "Follow-up", title: "What belongs in a follow-up sent within the hour", summary: "Four parts, in order, and what to leave out.", body: `A follow-up has one job: make the next step easy. Speed helps, but only if the note is specific.

## Open with their problem
Start with the thing they said was costing them time or money, in their words. It shows you listened and frames everything after it.

## List the commitments
- What you will send, and when
- What they agreed to do
- The next meeting, with a date

## Answer the open question
If something could not be answered on the call, answer it or say when you will.

## Cut the rest
Skip the company history and the feature list. A short message gets read on a phone, between meetings.` },
  { slug: "single-threaded-deals", tag: "Pipeline", title: "Spotting a single-threaded deal early", summary: "One friendly contact is not a buying group.", body: `A deal with one contact depends on one calendar, one opinion and one job staying the same.

## Signs to watch
- Every meeting has the same single attendee
- You have never heard from whoever controls the budget
- Your contact speaks for colleagues you have not met

## How to widen it
Ask for help rather than permission. “Who will have to live with this day to day?” usually produces a name. Offer something that person would want, such as a short session on rollout.` },
  { slug: "crm-hygiene-is-a-design-problem", tag: "RevOps", title: "Record hygiene is a design problem", summary: "Reminders do not fix a process that asks for typing after every call.", body: `Teams try reminders, dashboards of shame and required fields. The data improves for a fortnight.

## Why it slips
The work happens at the worst moment, after a call and before the next one, and the person doing it gets little back.

## Change the job
Capture values from the conversation and ask the rep to confirm. Reviewing four suggestions is a different task from remembering and typing them.

## Keep evidence
Store the sentence behind each value. When a number is challenged, you can check it.` },
  { slug: "discovery-questions-that-earn-answers", tag: "Coaching", title: "Discovery questions that earn real answers", summary: "Ask about events, not opinions.", body: `“What are your pain points?” invites a shrug.

## Ask about a recent time
“Tell me about the last month-end.” Stories carry numbers, people and consequences.

## Follow the cost
- What happens when that goes wrong?
- Who notices first?
- What have you tried?

## Leave silence
The useful detail often arrives after the pause.` },
  { slug: "ai-in-sales-without-the-fiction", tag: "AI", title: "Using AI in sales without inventing facts", summary: "Keep arithmetic in code and claims tied to sources.", body: `Language models write fluently, which makes their mistakes easy to miss.

## Three rules
- Totals, win rates and dates are calculated from records, never generated
- Claims about a buyer point to a call
- Changes to data wait for a person

## Accept unknown
A blank field is honest. A plausible guess is worse than nothing, because someone will forecast on it.` },
];

export const walkthroughs: Article[] = [
  { slug: "first-follow-up", tag: "Walkthrough · illustrative", title: "From transcript to follow-up in one sitting", summary: "An illustrative example using a made-up company, Northwind Freight.", body: `This is an illustrative scenario to show the product. It is not a customer story.

## The situation
Priya has finished a 30-minute discovery call with Northwind Freight and has another in ten minutes.

## Step 1: add the call
She opens Calls, picks the deal and uploads the .vtt file from her meeting tool.

## Step 2: read the summary
The outcome, pains, objections and next steps appear. She corrects a surname.

## Step 3: approve updates
Budget and decision maker are suggested with quotes. She approves both.

## Step 4: send the email
The draft lists the questionnaire she promised. She copies it into her mail client.` },
  { slug: "stalled-deal", tag: "Walkthrough · illustrative", title: "Inspecting a stalled deal before the forecast call", summary: "An illustrative example using a made-up company, Cobalt Labs.", body: `This is an illustrative scenario to show the product. It is not a customer story.

## The flag
The deal page shows no activity for 14 days and only one contact.

## The question
The manager asks, “What concern is still open?” The answer cites a call where an integration question was never resolved.

## The plan
A next-move plan suggests answering it in writing and inviting a technical colleague. Both become tasks with dates.` },
  { slug: "handoff", tag: "Walkthrough · illustrative", title: "Handing a signed deal to customer success", summary: "An illustrative example of keeping promises intact.", body: `This is an illustrative scenario to show the product. It is not a customer story.

## Before the kickoff
The success lead opens the deal workspace and reads the goals, concerns and commitments from the sales calls.

## Ask
“What did we promise about onboarding?” returns the two relevant passages.

## Carry on
Open commitments become tasks with new owners.` },
];

export const playbook: [string, string][] = [
  ["Start with one workflow", "Pick the chore that hurts most, usually call follow-up. Measure how long it takes today, so you can tell whether anything changed."],
  ["Get clean inputs", "Turn on transcription in your meeting tool and tell buyers you record. Consent comes first, and the law differs by place."],
  ["Write your format", "Decide what every summary must capture. Six useful headings beat twenty aspirational ones."],
  ["Keep a person in the loop", "Review drafts and approve field changes. It catches errors and builds trust."],
  ["Coach from evidence", "Use two or three call moments per one-to-one, not a scorecard."],
  ["Review monthly", "Ask which outputs people use unedited, which they rewrite and which they ignore. Change the templates accordingly."],
];

export const glossary: [string, string][] = [
  ["Account", "A company you sell to, with its contacts and deals."], ["Account executive", "The seller who owns an opportunity through to signature."], ["ARR", "Annual recurring revenue."],
  ["BANT", "Budget, authority, need and timeline: a simple qualification check."], ["Battlecard", "Short notes on how to handle a competitor."], ["Buying committee", "The people who influence or approve a purchase."],
  ["CAC", "Customer acquisition cost: sales and marketing spend per new customer."], ["Champion", "Someone inside the buyer who argues for you."], ["Churn", "Customers or revenue lost in a period."], ["Close date", "The date a deal is expected to be decided."],
  ["CRM", "Software that stores customer and deal records."], ["Decision criteria", "What the buyer will judge options against."], ["Decision process", "The steps and people between interest and signature."], ["Discovery", "Early conversations to understand the problem."],
  ["Economic buyer", "The person who controls the money."], ["Forecast", "An estimate of revenue expected in a period."], ["Gatekeeper", "Someone who controls access to a decision maker."], ["ICP", "Ideal customer profile: who benefits most from what you sell."],
  ["Inbound lead", "A prospect who contacted you."], ["Lead", "A possible customer not yet qualified."], ["MEDDPICC", "Metrics, economic buyer, decision criteria, decision process, paper process, identified pain, champion, competition."],
  ["MRR", "Monthly recurring revenue."], ["Multithreading", "Building relationships with several people at one account."], ["Mutual action plan", "A shared list of steps and dates to reach a decision."], ["Next step", "The agreed action that moves a deal on."],
  ["Objection", "A concern that could stop the purchase."], ["Outbound", "Outreach you initiate."], ["Pain point", "A problem costing the buyer time, money or risk."], ["Paper process", "Legal, security and procurement steps."], ["Pipeline", "All open opportunities."],
  ["Pipeline coverage", "Open pipeline divided by quota."], ["Qualification", "Judging whether a deal is worth pursuing."], ["Quota", "The sales target for a period."], ["RevOps", "Revenue operations: the systems and process behind selling."],
  ["SDR", "Sales development representative, who opens conversations."], ["Single-threaded", "A deal with only one engaged contact."], ["Stage", "Where a deal sits in the process."], ["Win rate", "Won deals divided by all closed deals."],
];

export const faqs: [string, [string, string][]][] = [
  ["Product", [["What is AfterCall?", "A sales assistant that handles the work after calls and keeps a memory of each deal."], ["Does it join my meetings?", "No. You paste or upload a transcript, or upload audio."], ["Which languages work?", "The AI model handles many languages; check the output for yours before relying on it."], ["Can I edit results?", "Yes, everything it writes can be changed."]]],
  ["Data", [["Where is data stored?", "In a PostgreSQL database hosted by Supabase."], ["Who processes it with AI?", "Text and audio you submit are sent to Google’s Gemini API to produce results."], ["Can I delete data?", "Yes. You can delete calls and deals, or ask us to remove your workspace."], ["Can I export?", "Deals, contacts and tasks download as CSV."]]],
  ["Billing", [["Is there a free plan?", "Yes, with monthly limits."], ["How are plans activated?", "Automatically when Stripe confirms your payment."], ["Can I cancel?", "Yes, at any time."]]],
];

export const help: [string, string][] = [
  ["Add your first call", "Go to Calls → Add a call. Paste text or upload .txt, .vtt, .srt or audio under 14 MB. Pick a deal so history builds up."],
  ["Approve record updates", "Open the call. Under suggested updates, approve or reject each one."],
  ["Write a follow-up", "On a processed call, choose Draft follow-up. Edit, copy or open it in your mail app."],
  ["Import your deals", "Go to Deals → Import CSV with columns name, account, stage, amount, close_date."],
  ["Invite a teammate", "Settings → Team. They create an account with the invited email address."],
  ["Connect Slack", "Create a Slack incoming webhook and paste it in Integrations."],
  ["Use the API or MCP", "Create a key in Integrations. Send it as a Bearer token."],
];

export const legal: Record<string, { title: string; body: string }> = {
  privacy: { title: "Privacy Policy", body: `This template describes how AfterCall handles data. Have it reviewed by a lawyer and add your company details before launch.

## Data we collect
- Account details: name, email address and password (stored hashed by our authentication provider)
- Workspace content: transcripts, audio you upload, deals, contacts, tasks and generated text
- Usage records: credits and calls used

## How it is used
To provide the service, enforce plan limits and support you. We do not sell personal data.

## Processors
Supabase (database and authentication), Google Gemini (AI processing), Stripe (payments) and our hosting provider.

## Your responsibilities
You must have the right to record and upload conversations, including any consent required from participants.

## Your rights
You may request access, correction, export or deletion through the contact page.

## Cookies
We use only the cookies needed to keep you signed in. There is no advertising tracking.` },
  terms: { title: "Terms of Service", body: `These are template terms. Have them reviewed before launch.

## The service
AfterCall provides software that processes sales conversations you supply.

## Your account
Keep your credentials and API keys secret. You are responsible for activity in your workspace.

## Acceptable use
Do not upload material you have no right to process, attempt to reach other workspaces or disrupt the service.

## AI output
Generated text can be wrong. Check it before you send it or rely on it.

## Your content
You own what you upload. You give us permission to process it to run the service.

## Liability
The service is provided as is, to the extent the law allows.

## Ending
You may stop at any time. We may suspend accounts that break these terms.` },
  msa: { title: "Master Subscription Agreement", body: `Template agreement for workspace subscriptions. Have it reviewed before launch.

## Subscription
Plans are billed monthly in advance and renew until cancelled.

## Fees
Fees are shown on the pricing page. Taxes may apply.

## Limits
Each plan has monthly limits for calls, credits and users.

## Data protection
Handling of personal data is described in the Privacy Policy.

## Confidentiality
Each party protects the other’s confidential information.

## Termination
Either party may end the subscription. On request, workspace data is deleted.` },
};

posts.push(...morePosts);
walkthroughs.push(...moreWalkthroughs);
glossary.push(...moreGlossary);
glossary.sort((a, b) => a[0].localeCompare(b[0]));
faqs.push(...moreFaqs);
playbook.push(...morePlaybook);
Object.assign(legal, moreLegal);
