import type { Metadata } from "next";
import { Banner } from "@/components/Page";
import LeadForm from "@/components/LeadForm";
import { Cards, Cta, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Referral" };
export default function Referral() {
  return (<><Banner chip="Referral" title="Know a team that needs this?" text="A formal reward scheme is not open yet. Register your interest and we will contact you with terms if it launches." />
    <Section><Heading title="Ways to take part" /><div className="mt-10"><Cards cols={2} items={[{ title: "Current users", text: "Invite a peer to try the free plan." }, { title: "Consultants and partners", text: "Tell us about the teams you help." }]} /></div></Section>
    <Section tone="white"><Heading title="Register interest" /><div className="mx-auto mt-8 max-w-xl"><LeadForm kind="referral" cta="Register" message="Who do you work with?" /></div></Section><Cta /></>);
}
