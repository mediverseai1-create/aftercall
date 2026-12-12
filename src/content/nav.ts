export type NavLink = { label: string; href: string; note?: string };
export type NavColumn = { title: string; blurb?: string; links: NavLink[] };

export const productMenu: NavColumn[] = [
  { title: "AfterCall", blurb: "Your post-call sales assistant", links: [
    { label: "Overview", href: "/ai-sales-assistant", note: "What an AI sales assistant does" },
    { label: "Ask AfterCall", href: "/product/ask", note: "Questions answered from your own deals" },
    { label: "Integrations", href: "/integrations", note: "Transcripts in, updates out" },
    { label: "Security", href: "/security", note: "How your data is handled" },
  ] },
  { title: "Intelligence", blurb: "Understand every deal", links: [
    { label: "Deal inspection", href: "/product/deal-inspection" },
    { label: "Coaching and performance", href: "/product/coaching" },
    { label: "Buyer needs and intent", href: "/product/buyer-intelligence" },
    { label: "Competitor intelligence", href: "/product/competitor-intelligence" },
    { label: "Sales plays", href: "/product/sales-plays" },
  ] },
  { title: "Execution", blurb: "Clear the admin", links: [
    { label: "Pre-meeting briefs", href: "/product/pre-meeting-briefs" },
    { label: "Call summaries", href: "/product/summaries" },
    { label: "Follow-up emails", href: "/product/follow-up-emails" },
    { label: "CRM autofill", href: "/product/crm-autofill" },
    { label: "AI tasks", href: "/product/tasks" },
  ] },
  { title: "Workspace", blurb: "One place to work a deal", links: [
    { label: "Deal pipeline", href: "/product/deal-pipeline" },
    { label: "Deal workspace", href: "/product/deal-workspace" },
    { label: "Sharing and collaboration", href: "/product/sharing" },
    { label: "Workspace overview", href: "/workspace" },
  ] },
];

export const servicesMenu: NavLink[] = [
  { label: "Account executives", href: "/solutions/account-executives", note: "Spend the afternoon selling, not typing" },
  { label: "Sales managers", href: "/solutions/sales-managers", note: "Coach from evidence" },
  { label: "Customer success", href: "/solutions/customer-success", note: "Handoffs that keep the context" },
  { label: "Sales leaders", href: "/solutions/sales-leaders", note: "Inspect pipeline without status meetings" },
  { label: "RevOps", href: "/solutions/revops", note: "Cleaner records with less chasing" },
];

export const resourcesMenu: NavColumn[] = [
  { title: "Company", links: [
    { label: "About us", href: "/about", note: "Why AfterCall exists" },
    { label: "Careers", href: "/careers", note: "Work on this with us" },
    { label: "Early customers", href: "/customers", note: "Help shape the product" },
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
    { label: "Help centre", href: "/help", note: "How to do things" },
    { label: "Glossary", href: "/glossary", note: "Sales terms, explained" },
  ] },
];

export const footerColumns: NavColumn[][] = [
  [{ title: "Intelligence", links: [{ label: "Ask AfterCall", href: "/product/ask" }, ...productMenu[1].links] }],
  [{ title: "Execution", links: productMenu[2].links }],
  [{ title: "Workspace", links: productMenu[3].links }],
  [
    { title: "Use cases", links: servicesMenu.map(({ label, href }) => ({ label, href })) },
  ],
  [
    { title: "Company", links: [{ label: "About us", href: "/about" }, { label: "Careers", href: "/careers" }, { label: "Referral", href: "/referral" }, { label: "Press", href: "/press" }, { label: "Contact", href: "/contact" }] },
    { title: "Resources", links: [
      { label: "Template library", href: "/templates" }, { label: "Comparisons", href: "/compare" }, { label: "Glossary", href: "/glossary" },
      { label: "Zoho and AfterCall", href: "/integrations/zoho" }, { label: "FAQs", href: "/faq" }, { label: "Security", href: "/security" },
      { label: "Help centre", href: "/help" }, { label: "Subscription agreement", href: "/legal/msa" },
    ] },
  ],
];
