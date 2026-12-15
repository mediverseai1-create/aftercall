import type { Metadata } from "next";
import { playbook } from "@/content/articles";
import { Banner } from "@/components/Page";
import { Cards, Cta, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "AI in sales playbook" };
export default function Playbook() {
  return (<><Banner chip="Playbook" title="The operating playbook for AI in sales" text="Eight decisions that determine whether AI raises revenue performance or adds noise." />
    <Section><Heading title="What the playbook covers" /><ol className="mx-auto mt-12 max-w-3xl space-y-5">{playbook.map(([t, d], i) => <li key={t} className="card flex gap-5 bg-paper p-6"><span className="serif text-3xl text-blue">{i + 1}</span><div><h3 className="h3">{t}</h3><p className="mt-2 leading-7 text-muted">{d}</p></div></li>)}</ol></Section>
    <Section tone="cream"><Heading title="Make AI useful in the daily routine" /><div className="mt-10"><Cards items={[{ title: "Inbox", text: "Draft replies from the last call.", href: "/product/follow-up-emails" }, { title: "Calendar", text: "Brief yourself before meetings.", href: "/product/pre-meeting-briefs" }, { title: "Records", text: "Approve updates, skip typing.", href: "/product/crm-autofill" }]} /></div></Section><Cta /></>);
}
