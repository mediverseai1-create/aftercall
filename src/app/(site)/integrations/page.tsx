import Link from "next/link";
import type { Metadata } from "next";
import { Banner } from "@/components/Page";
import { Band, Cards, Cta, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Integrations" };
const code = (s: string) => <pre className="overflow-x-auto bg-navy p-5 text-xs leading-6 text-sky">{s}</pre>;
export default function Integrations() {
  return (<><Banner chip="Integrations" title="Every demo and deal in one memory" text="Get conversations in from the tools you already use, and send the results where work happens."><Link href="/signup" className="btn-white">Start free</Link></Banner><Band />
    <Section><Heading title="Pull context in, push updates out" /><div className="mt-10"><Cards items={[{ title: "Meeting tools", text: "Upload caption or transcript files exported from Zoom, Google Meet or Teams." }, { title: "Audio", text: "Upload a recording and it is transcribed." }, { title: "CSV", text: "Import deals and contacts; export them any time." }, { title: "Slack", text: "Post call summaries through an incoming webhook." }, { title: "Webhooks", text: "Signed events for processed calls and approved updates." }, { title: "Email", text: "Open drafts in your own mail client." }]} /></div></Section>
    <Section tone="white" id="mcp"><Heading chip="MCP" title="No more pasting transcripts into chat" text="Connect an MCP-capable assistant to your workspace with a key. It can search deals, read call summaries and list tasks." /><div className="mx-auto mt-8 max-w-2xl">{code(`{\n  "mcpServers": {\n    "aftercall": {\n      "type": "http",\n      "url": "https://YOUR-DOMAIN/api/mcp",\n      "headers": { "Authorization": "Bearer ac_your_key" }\n    }\n  }\n}`)}</div></Section>
    <Section tone="cream" id="api"><Heading chip="API and webhooks" title="Make it part of your own stack" text="Available on Pro and Business." /><div className="mx-auto mt-8 max-w-2xl">{code(`GET  /api/v1/deals\nGET  /api/v1/calls\nPOST /api/v1/calls   { "title", "transcript", "deal_id"? }\nAuthorization: Bearer ac_your_key`)}</div></Section>
    <Section><Heading title="Not available yet" text="Native Salesforce and HubSpot sync, calendar sync and a meeting bot are not built. CSV, webhooks and the API cover those paths for now." /></Section><Cta /></>);
}
