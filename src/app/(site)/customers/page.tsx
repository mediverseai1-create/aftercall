import type { Metadata } from "next";
import { walkthroughs } from "@/content/articles";
import { ArticleGrid, Banner } from "@/components/Page";
import LeadForm from "@/components/LeadForm";
import { Cards, Cta, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Early customers" };
export default function Customers() {
  return (<><Banner chip="Early customers" title="Our first stories have not been written" text="We do not publish quotes we have not been given. Join early and help decide what gets built." />
    <Section><Heading title="What early teams get" /><div className="mt-10"><Cards items={[{ title: "A direct line", text: "Feedback goes to the people building it." }, { title: "Import help", text: "Assistance bringing existing deals across." }, { title: "A say", text: "Your gaps shape the roadmap." }]} /></div></Section>
    <Section tone="white"><Heading title="Illustrative walkthroughs" text="Made-up companies that show how the product is used." /><div className="mt-10"><ArticleGrid items={walkthroughs} base="/walkthroughs" /></div></Section>
    <Section tone="cream"><Heading title="Join as an early team" /><div className="mx-auto mt-8 max-w-xl"><LeadForm kind="early_customer" cta="Apply" message="Tell us about your team" /></div></Section><Cta /></>);
}
