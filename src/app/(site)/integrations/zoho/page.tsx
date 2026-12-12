import type { Metadata } from "next";
import { Band, Cards, Cta, Heading, Hero, Section, Steps } from "@/components/sections";
import { Visual } from "@/components/visuals";
export const metadata: Metadata = { title: "Zoho and AfterCall" };
export default function Zoho() {
  return (<><Hero chip="Zoho + AfterCall" title="Spend less of the day inside your CRM" text="Use AfterCall for the call follow-through and move the results into Zoho CRM with CSV or a webhook automation. There is no native Zoho connector."><Visual kind="crm" /></Hero><Band />
    <Section><Heading title="What Zoho teams can use today" /><div className="mt-10"><Cards items={[{ title: "Summaries", text: "Copy or send recaps." }, { title: "Field suggestions", text: "Approve, then export." }, { title: "Follow-ups", text: "Drafted from the call." }]} /></div></Section>
    <Section tone="white"><Heading title="How to connect" /><div className="mt-14"><Steps steps={[{ title: "Export from Zoho", text: "Download deals as CSV with name, account, stage, amount and close date, then import them.", visual: "pipeline" }, { title: "Add a webhook", text: "Point AfterCall at a Zoho Flow or other automation URL to receive approved updates.", visual: "crm" }, { title: "Map the fields", text: "In your automation, match the payload fields to Zoho fields and test with one deal.", visual: "summary" }]} /></div></Section><Cta /></>);
}
