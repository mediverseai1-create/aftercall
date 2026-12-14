# Reference audit and implementation checklist

Reference: sybill.ai (audited 2026-12-12, desktop 1366px and mobile 375px).

## Design system
| Token | Value |
|---|---|
| Navy (header, hero, footer) | `#091230` |
| Cream (problem and CTA sections) | `#FCF7EF` |
| Paper (proof sections) | `#FFFDF7` |
| Accent blue (headline emphasis) | `#00359E` |
| Sky (hero second line, visual frames) | `#93DCFD` |
| Ink / muted | `#1A1A1A` / `#535862` |
| Display font | PP Fragment (commercial) → **Newsreader** (open licence substitute) |
| Body / label fonts | Inter / DM Mono |
| Buttons | square corners, 48px tall, 14px; outline-on-navy + solid white pair |
| Header | 80px, sticky, navy; three mega-menus + two links; login + two buttons; hamburger under 992px |
| Type scale | H1 39px/1.1, H2 48px/1.18, body 14–18px |

## Homepage section order
1. Navy hero: mono quote chip, two-tone serif headline, paragraph, two buttons; framed product mock on the right; grid texture
2. Black band + outlined logo strip
3. Cream: two-tone centred heading, then four alternating rows (label chip, H2, paragraph, three ticks, attributed quote, framed visual)
4. Proof: logo tabs, quote slider, two story cards
5. Navy: 2×2 audience grid
6. Three common questions
7. Stack: integrations / API-MCP / security cards
8. CTA on cream grid
9. Navy footer: blurb + 5 link columns, legal bar

## Page inventory → AfterCall route
| Reference | AfterCall |
|---|---|
| / | / |
| /ai-sales-agent, /workspace, /integrations, security | /ai-sales-assistant, /workspace, /integrations, /security |
| 6 intelligence + 5 execution + 3 workspace + coach pages | /product/[slug] |
| 5 use-case pages | /solutions/[slug] |
| /pricing | /pricing |
| /sybill-vs-*, /sybill-plus-gong, /comparisons | /compare, /compare/[slug] |
| /about-us, /careers, /referral, /press, /customer-love | /about, /careers, /referral, /press, /customers |
| /resource-hub, /webinars, /templates, /blogs, playbook, /glossary, /faq | /resources, /webinars, /templates, /blog, /blog/[slug], /playbook, /glossary, /faq |
| customer stories | /walkthroughs/[slug] (labelled illustrative) |
| /zoho | /integrations/zoho |
| /book-a-demo, /contact-us | /signup (also replaces the demo page), /contact |
| /msa, /privacy-policy, /terms-of-service, trust, help | /legal/msa, /legal/privacy, /legal/terms, /security, /help |
| app login / signup | /login, /signup, /forgot-password, /reset-password |

## Product modules (app)
Home/Ask, Calls (upload/paste/audio → summary, next steps, CRM field suggestions), Deals (pipeline, workspace, inspection),
Contacts, Accounts, Tasks, Emails, Pre-meeting briefs, Coaching, Buyer intelligence, Competitors, Sales plays,
Templates, Collections (snippets/sharing), Analytics, Integrations (webhooks, Slack webhook, API keys, MCP, CSV), Notifications,
Settings, Team, Billing and credits.

Credit rule (same as reference): things you ask for cost credits; automatic call processing does not.

## Pricing
Reference: Free / Pro / Business (popular) / Enterprise, comparison table, credits explainer, FAQ.
AfterCall: Free $0 / Starter $47 / Pro $57 (popular) / Business $97, per workspace per month.

## Deliberate departures (honesty and IP)
- No customer logos, quotes, ratings, team counts or certifications: AfterCall has none yet. Those slots hold clearly labelled product examples.
- No reference assets, logo or wording. All copy and illustrations are original.
- No annual toggle (the supplied payment links are monthly only).
- No meeting bot or native Salesforce/HubSpot sync: not buildable without vendor apps. Audio upload, transcript import, CSV, webhooks and API cover the workflow and the copy says exactly that.
- No invented webinars, job openings, press coverage or referral commissions.

## Checklist
- [ ] Design system, header, footer, mobile menu
- [ ] Homepage (9 sections)
- [ ] Feature, solution, comparison pages
- [ ] Pricing, company, resource, legal pages
- [ ] Database schema + RLS
- [ ] Auth (signup, login, reset, protected routes)
- [ ] App modules
- [ ] AI workflows + credit limits
- [ ] API, MCP, webhooks
- [ ] Billing + Stripe webhook
- [ ] Tests, build, visual comparison
- [ ] Commit, push, deployment notes
