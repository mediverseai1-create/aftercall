export type NavLink = { label: string; href: string; note?: string };
export type NavColumn = { title: string; blurb?: string; links: NavLink[] };

export const productMenu: NavColumn[] = [
  { title: "AfterCall", blurb: "The AI revenue engine", links: [
    { label: "Overview", href: "/ai-sales-assistant", note: "How the AI engine works" },
    { label: "Ask AfterCall", href: "/product/ask", note: "Answers cited from your deals" },
    { label: "Integrations", href: "/integrations", note: "Transcripts in, updates out" },
    { label: "Security", href: "/security", note: "How your data is handled" },
  ] },
  { title: "Intelligence", blurb: "Analyze every deal", links: [
    { label: "Deal inspection", href: "/product/deal-inspection" },
    { label: "Coaching and performance", href: "/product/coaching" },
    { label: "Buyer needs and intent", href: "/product/buyer-intelligence" },
    { label: "Competitor intelligence", href: "/product/competitor-intelligence" },
    { label: "Sales plays", href: "/product/sales-plays" },
  ] },
  { title: "Execution", blurb: "Automate the follow-through", links: [
    { label: "Pre-meeting briefs", href: "/product/pre-meeting-briefs" },
    { label: "Call summaries", href: "/product/summaries" },
    { label: "Follow-up emails", href: "/product/follow-up-emails" },
    { label: "CRM autofill", href: "/product/crm-autofill" },
    { label: "AI tasks", href: "/product/tasks" },
  ] },
  { title: "Workspace", blurb: "One workspace per deal", links: [
    { label: "Deal pipeline", href: "/product/deal-pipeline" },
    { label: "Deal workspace", href: "/product/deal-workspace" },
    { label: "Sharing and collaboration", href: "/product/sharing" },
    { label: "Workspace overview", href: "/workspace" },
  ] },
];

export const servicesMenu: NavLink[] = [
  { label: "Account executives", href: "/solutions/account-executives", note: "Recover selling hours" },
  { label: "Sales managers", href: "/solutions/sales-managers", note: "Coach from call evidence" },
  { label: "Customer success", href: "/solutions/customer-success", note: "Handoffs that keep the context" },
  { label: "Sales leaders", href: "/solutions/sales-leaders", note: "Forecast from evidence" },
  { label: "RevOps", href: "/solutions/revops", note: "Complete data at the source" },
];

export const resourcesMenu: NavColumn[] = [
  { title: "Company", links: [
    { label: "About us", href: "/about", note: "Why AfterCall exists" },
    { label: "Security", href: "/security", note: "How customer data is protected" },
  ] },
  { title: "Learn", links: [
    { label: "Resource hub", href: "/resources", note: "Everything in one place" },
    { label: "Walkthroughs", href: "/webinars", note: "Guided product tours" },
    { label: "Templates", href: "/templates", note: "Prompts and email formats" },
    { label: "Comparisons", href: "/compare", note: "Plain side-by-side answers" },
  ] },
  { title: "Read", links: [
    { label: "Blog", href: "/blog", note: "Practical sales writing" },
    { label: "AI in sales playbook", href: "/playbook", note: "A step-by-step guide" },
    { label: "Help center", href: "/help", note: "Guides for every workflow" },
    { label: "Glossary", href: "/glossary", note: "Sales terms, explained" },
  ] },
];

export const footerColumns: NavColumn[][] = [
  [{ title: "Product", links: [{ label: "AI sales assistant", href: "/ai-sales-assistant" }, { label: "Ask AfterCall", href: "/product/ask" }, { label: "Deal inspection", href: "/product/deal-inspection" }, { label: "CRM autofill", href: "/product/crm-autofill" }, { label: "Follow-up emails", href: "/product/follow-up-emails" }, { label: "Pricing", href: "/pricing" }] }],
  [{ title: "Solutions", links: servicesMenu.map(({ label, href }) => ({ label, href })) }],
  [{ title: "Company", links: [{ label: "About us", href: "/about" }, { label: "Security", href: "/security" }, { label: "Integrations", href: "/integrations" }, { label: "Comparisons", href: "/compare" }] }],
  [{ title: "Learn", links: [{ label: "Resource hub", href: "/resources" }, { label: "Blog", href: "/blog" }, { label: "Help center", href: "/help" }, { label: "FAQs", href: "/faq" }, { label: "Glossary", href: "/glossary" }] }],
];
