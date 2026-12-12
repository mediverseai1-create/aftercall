import type { Metadata } from "next";
import { Banner } from "@/components/Page";
import LeadForm from "@/components/LeadForm";
import { Cards, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Careers" };
export default function Careers() {
  return (<><Banner chip="Careers" title="Help take the busywork out of selling" text="There are no open roles listed right now. If the problem interests you, introduce yourself." />
    <Section><Heading title="How we like to work" /><div className="mt-10"><Cards items={[{ title: "Small and direct", text: "Talk to users, ship, listen." }, { title: "Written first", text: "Decisions are recorded where others can read them." }, { title: "Craft matters", text: "Details are part of the job." }]} /></div></Section>
    <Section tone="white"><Heading title="Introduce yourself" /><div className="mx-auto mt-8 max-w-xl"><LeadForm kind="careers" cta="Send" message="What would you like to work on?" /></div></Section></>);
}
