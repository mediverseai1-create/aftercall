export type PlanId = "free" | "starter" | "pro" | "business";

export type Plan = {
  id: PlanId; name: string; price: number; blurb: string; popular?: boolean; link?: string;
  credits: number; calls: number; seats: number; api: boolean; features: string[];
};

// credits and calls are per workspace per calendar month.
export const PLANS: Record<PlanId, Plan> = {
  free: { id: "free", name: "Free", price: 0, blurb: "Run the full AI workflow on your own pipeline.", credits: 100, calls: 10, seats: 1, api: false,
    features: ["10 processed calls a month", "100 AI credits a month", "Summaries, tasks and email drafts", "Record suggestions with approval", "Deals, contacts and accounts", "1 user"] },
  starter: { id: "starter", name: "Starter", price: 47, blurb: "For sellers who want post-call work automated.", credits: 1000, calls: 100, seats: 3, api: false, link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER,
    features: ["100 processed calls a month", "1,000 AI credits a month", "Audio upload and transcription", "Custom summary and email templates", "Slack delivery", "Up to 3 users"] },
  pro: { id: "pro", name: "Pro", price: 57, popular: true, blurb: "For teams building shared deal intelligence.", credits: 3000, calls: 400, seats: 10, api: true, link: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO,
    features: ["400 processed calls a month", "3,000 AI credits a month", "API, webhooks and MCP access", "Coaching reviews and sales plays", "Collections and sharing", "Up to 10 users"] },
  business: { id: "business", name: "Business", price: 97, blurb: "For revenue organizations with high call volume.", credits: 10000, calls: 1500, seats: 50, api: true, link: process.env.NEXT_PUBLIC_STRIPE_LINK_BUSINESS,
    features: ["1,500 processed calls a month", "10,000 AI credits a month", "Everything in Pro", "Priority support", "Data import help", "Up to 50 users"] },
};
export const PLAN_LIST = Object.values(PLANS);

export const CREDIT_COST = { ask: 5, brief: 10, coaching: 10, play: 10, business_case: 15, rewrite: 2 } as const;
export type CreditKind = keyof typeof CREDIT_COST;
