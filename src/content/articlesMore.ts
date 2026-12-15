// Additional resource content, merged into the lists in articles.ts.
import type { Article } from "./articles";

const p = (slug: string, tag: string, title: string, summary: string, body: string): Article => ({ slug, tag, title, summary, body });

export const moreWalkthroughs: Article[] = [
  p("record-updates", "Walkthrough · example", "Approving record updates after a demo", "An example scenario using a made-up company, Atlas Clinics.", `This is an example scenario to show the product. It is not a customer story.

## After the demo
Sam uploads the transcript and attaches it to the Atlas Clinics deal.

## What is suggested
A budget figure, a next step and a named decision maker appear, each beside the current value and the sentence that supports it.

## What Sam does
Sam approves the next step and decision maker. The figure was a rough guess said aloud, so Sam rejects it. Nothing changes until a button is pressed.`),
  p("meeting-prep", "Walkthrough · example", "Preparing for a second meeting in ten minutes", "An example scenario using a made-up company, Lumen Co.", `This is an example scenario to show the product. It is not a customer story.

## Generate the brief
Mei opens the deal and creates a pre-meeting brief with the instruction “focus on rollout”.

## Read it
It lists who has attended, what is still open and what is not yet known.

## Ask one more thing
On the home page, Mei asks what the buyer said about timing and follows the citation back to the call.`),
  p("connect-an-assistant", "Walkthrough · example", "Connecting your own AI assistant over MCP", "Pro and Business: give an assistant read access to deals, calls and tasks.", `This walkthrough uses sample data.

## Create a key
Open Integrations and create an API key. Copy it then; it is shown once.

## Add the server
Point an MCP-capable client at your site's /api/mcp address with the key as a Bearer token.

## Try it
Ask the assistant to search your deals or list open tasks. Revoke the key from the same page to cut access.`),
];

export const moreGlossary: [string, string][] = [
  ["ACV", "Annual contract value: what one contract is worth per year."], ["API", "A way for software to read or write data in another system."], ["Average deal size", "Total won value divided by the number of deals won."], ["Blocker", "A person or condition preventing progress."], ["Bottom of funnel", "The late stage, when a buyer is choosing."],
  ["Call disposition", "The recorded result of a call."], ["Cross-sell", "Selling an additional product to an existing customer."], ["Deal review", "A focused look at one opportunity and what it needs."], ["Deal slippage", "A deal moving past its expected close date."], ["Demo", "A walkthrough of the product for a prospective buyer."],
  ["Enablement", "Training and material that help sellers do the job."], ["Expansion", "Added revenue from current customers."], ["Follow-up", "The message or action after a meeting."], ["Handoff", "Passing a customer from one team to another."], ["Intent", "Signs that a buyer is actively considering a purchase."],
  ["MCP", "Model Context Protocol: a standard way for AI assistants to use outside tools and data."], ["MQL", "Marketing qualified lead."], ["NRR", "Net revenue retention: revenue kept and grown from existing customers."], ["Proof of concept", "A limited trial to show that something works."], ["Procurement", "The team or process that handles purchasing."],
  ["Renewal", "A customer extending a subscription."], ["Sales cycle", "Time from first contact to decision."], ["SQL", "Sales qualified lead."], ["Upsell", "Moving a customer to a larger plan."], ["Value proposition", "Why a buyer should choose you, in their terms."], ["Webhook", "A message one system sends another when something happens."], ["Weighted pipeline", "Open amounts multiplied by a probability for each stage."],
];

export const helpGroups: [string, [string, string][]][] = [
  ["Getting started", [
    ["Create your workspace", "Sign up with your work email and confirm it from the message you receive. A workspace is created on first sign-in."],
    ["Reset a password", "Choose “Forgot password” on the sign-in page and follow the emailed link."],
  ]],
  ["Calls and follow-up", [
    ["Reprocess a call", "Open the call and choose Reprocess if the summary failed or you changed your summary focus."],
    ["Change how emails sound", "Add notes under Settings → Writing style for emails, or save an email template under Templates and pick it when drafting."],
    ["Shape your summaries", "Set a focus in Settings, or save Summary headings under Templates. New calls take them into account."],
    ["Save a moment from a call", "Paste the passage into Save a snippet on the call page and name a collection. Pro and Business."],
  ]],
  ["Deals and teamwork", [
    ["Understand deal warnings", "A deal is flagged for no recorded call, 14 or more quiet days, fewer than two contacts, no next step, no decision maker, a passed close date or overdue tasks."],
    ["Read the weighted pipeline", "Each open amount is multiplied by a stage figure: discovery 10%, evaluation 30%, proposal 55%, negotiation 75%."],
    ["Write a sales play", "Open Plays, give it a name and say when to use it. Suggestions on any deal can draw on it."],
    ["Export your data", "Deals, contacts and tasks each download as CSV."],
  ]],
  ["Billing and limits", [
    ["What uses credits", "Questions 5, briefs, coaching reviews and next-move plans 10, business cases 15 and extra email drafts 2. Processing a call counts towards the monthly call limit."],
    ["Change plan", "Open Billing and pick a plan. It activates once the payment provider confirms payment."],
  ]],
  ["Developers", [
    ["Check a webhook is from us", "Each request carries X-AfterCall-Signature, a hex HMAC-SHA256 of the raw body using your webhook secret. Compare it before trusting the data."],
    ["API limits and errors", "Lists return up to 200 newest records. A 401 means the key is wrong or revoked; a 429 means a plan limit was reached."],
  ]],
];

export const moreFaqs: [string, [string, string][]][] = [
  ["Getting set up", [["Do I need to install anything?", "No. AfterCall runs in the browser."], ["Can my team share a workspace?", "Yes, on plans with more than one user. Invite people from Settings."], ["Can I try it without a CRM?", "Yes. It keeps its own deals, contacts and tasks."]]],
  ["Accuracy and control", [["Can the AI be wrong?", "Yes. Check output before relying on it, especially names and figures."], ["Will it change records by itself?", "No. Field changes wait for your approval."], ["Does it make up numbers for reports?", "Pipeline totals and win rates are calculated from your records, not generated."]]],
];

export const morePlaybook: [string, string][] = [
  ["Agree what stays human", "Write down what AI may draft and what a person must decide. Pricing, promises and anything sent to a buyer belong to people."],
  ["Handle data with care", "Decide who may upload calls, how long you keep them and how a buyer can ask for deletion."],
];
