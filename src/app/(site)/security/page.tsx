import type { Metadata } from "next";
import { Banner } from "@/components/Page";
import { Cards, Cta, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Security" };
export default function Security() {
  return (<><Banner chip="Security" title="How your data is protected" text="What is in place, stated plainly." />
    <Section><Heading title="Controls in the product" /><div className="mt-10"><Cards items={[{ title: "Workspace isolation", text: "PostgreSQL row-level security limits every query to your workspace." }, { title: "Authentication", text: "Handled by Supabase Auth with password recovery." }, { title: "Server-only secrets", text: "AI and administrative keys never reach the browser." }, { title: "API keys", text: "Stored as hashes and revocable." }, { title: "Signed webhooks", text: "Verify that events came from us." }, { title: "Deletion", text: "Remove calls and deals yourself." }]} /></div></Section>
    <Section tone="cream"><Heading title="Certifications" text="AfterCall does not currently hold SOC 2, ISO 27001 or similar certifications. Ask us before uploading regulated data." /></Section><Cta /></>);
}
