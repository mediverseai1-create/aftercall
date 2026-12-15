import type { Article } from "./articles";

const p = (slug: string, tag: string, title: string, summary: string, body: string): Article => ({ slug, tag, title, summary, body });

export const posts: Article[] = [
  p("follow-up-within-the-hour", "Follow-up", "The follow-up that wins the next meeting is sent within the hour", "Four components, in order, and what to omit.", `Speed creates momentum only when the message is specific. A fast, generic note costs credibility.

## Open with the buyer's problem
Lead with the cost they described, in their words. It proves the call was understood and frames everything after it.

## List the commitments
- What you will send, and by when
- What the buyer agreed to do
- The next meeting, with a date

## Resolve the open question
Answer what could not be answered on the call, or state when you will.

## Omit the rest
Company history and feature lists reduce reply rates. One screen, one decision.`),
  p("single-threaded-deals", "Pipeline", "Single-threaded deals fail quietly: how to detect them early", "One champion is a risk, not a buying committee.", `A deal with one contact depends on one calendar, one opinion and one job staying unchanged.

## Signals
- The same single attendee on every meeting
- No contact with whoever controls budget
- A champion who speaks for colleagues you have never met

## Remedy
Ask for help rather than permission: "Who has to live with this day to day?" Offer that person something relevant, such as a rollout session.

## Measure it
Treat fewer than two engaged contacts as a pipeline risk and review it at every forecast.`),
  p("crm-hygiene-is-a-design-problem", "RevOps", "Revenue data quality is a workflow design problem", "Reminders fail. Removing the typing works.", `Reminders, dashboards and required fields lift data quality for a fortnight, then it decays.

## Why it decays
The work lands after a call and before the next one, and the person doing it gets nothing back.

## Change the task
Capture values from the conversation and ask the rep to confirm. Reviewing four proposals is a different job from remembering and typing them.

## Keep the evidence
Store the sentence behind every value. When a number is challenged in a forecast review, the source is one click away.`),
  p("discovery-questions-that-earn-answers", "Coaching", "Discovery questions that surface budget, urgency and risk", "Ask about events, not opinions.", `"What are your pain points?" produces a shrug. Specific questions produce numbers.

## Anchor in a recent event
"Walk me through the last month-end." A story carries costs, people and consequences.

## Follow the cost
- What happens when it goes wrong?
- Who notices first?
- What has already been tried?

## Use silence
The most valuable detail usually arrives after the pause.`),
  p("ai-in-sales-without-the-fiction", "AI", "Deploying AI in revenue teams without inventing facts", "Keep arithmetic in code and every claim tied to a source.", `Language models write fluently, which makes their errors easy to miss. Three rules keep an AI revenue workflow trustworthy.

## Three rules
- Totals, win rates and dates are calculated from records, never generated
- Every claim about a buyer points to a call
- Changes to data wait for a person's approval

## Accept unknowns
A blank field is honest. A plausible guess is worse, because someone will forecast on it.`),
  p("mutual-action-plans", "Pipeline", "Mutual action plans shorten cycles when the buyer owns them", "Short, dated and owned by both sides.", `A plan held only by the seller is a wish list.

## Build it on the call
Ask what must happen before a decision, and write the steps in the buyer's order.

## Assign every line
- One named owner, not a department
- A date, even a provisional one
- A definition of done

## Keep it short
Five or six lines get read. Revisit the plan at the start of each meeting and move dates openly.`),
  p("handling-we-built-it-ourselves", "Objections", "Winning against the in-house build", "Treat the internal tool as an asset with a running cost.", `Someone at the buyer built that tool and may be in the room.

## Ask before comparing
- Who maintains it?
- What has been waiting on its backlog?
- What happens when the maintainer is away?

## Use the buyer's numbers
Do not estimate their costs. Record the hours or money they state and build the case on those figures.

## Offer a partial path
Sometimes replacing one component is the right answer. Say so when it is true.`),
  p("forecast-calls-without-theatre", "Management", "Run forecast calls on evidence, not narrative", "Spend the hour on decisions.", `Status rounds reward the best storyteller.

## Pre-read
Summaries, open concerns and missed dates can be reviewed before the meeting.

## Discuss only the flagged deals
Prioritize deals with a warning: no next step, one contact, a passed close date.

## End each discussion with an action
If the conversation will not change anything, it did not need the room.`),
  p("recording-calls-with-consent", "Practice", "Recording sales calls: consent is a precondition", "Rules differ by jurisdiction. The standard does not.", `Confirm you were permitted to capture a conversation before you upload it.

## State it at the start
Say that you are recording or transcribing, why, and who will see it.

## Offer an alternative
If a participant objects, stop and take notes by hand.

## Know the law
Some jurisdictions require every participant to agree. Check the rules where you and your buyers are, and take legal advice if unsure. This article is general information, not legal advice.`),
  p("handover-to-customer-success", "Handoff", "What customer success needs from every closed deal", "Goals, promises, people and risks.", `Buyers assume the vendor remembers what they said. Make that true.

## Transfer four things
- The problem they bought to solve and how they will judge success
- Every commitment on timing, scope or support
- The people: sponsor, users, skeptics
- Concerns that were parked rather than resolved

## Quote the buyer
A quoted sentence survives handover better than a paraphrase.`),
  p("writing-shorter-proposals", "Follow-up", "Proposals that get read lead with the decision", "Open with the buyer's choice, not your history.", `## Start with a summary the buyer can forward
The problem, the proposed scope, the price and the date a decision is needed.

## State exclusions
It prevents the argument that would otherwise occur in month two.

## Repeat only agreed prices
Introduce no number in writing that was never discussed.`),
  p("reading-buying-signals", "Discovery", "Buying signals that predict a close", "Actions outweigh compliments.", `"This looks great" costs nothing to say.

## Stronger signals
- They bring a colleague you did not request
- They ask how rollout or contracting works
- They share a date that matters to them
- They agree to an action, then complete it

## Record the sentence
At review, you need what was said, not how it felt.`),
];
