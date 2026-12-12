import Link from "next/link";
import type { Metadata } from "next";
import { Banner } from "@/components/Page";
import { Cards, Cta, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "About us" };
export default function About() {
  return (<><Banner chip="About" title="Why we exist" text="Selling is a conversation. Too much of the job happens after it, in forms and follow-ups." />
    <Section><div className="mx-auto max-w-2xl space-y-4 text-base leading-8 text-muted"><h2 className="h2 text-ink">A note on what we are building</h2><p>Most sales tools ask people to feed them. We wanted the reverse: a tool that takes the conversation you already had and gives you back the work that follows from it.</p><p>AfterCall is new. We would rather show you exactly what it does than borrow confidence we have not earned, so you will not find a wall of logos here yet.</p></div></Section>
    <Section tone="navy"><Heading dark title="What we hold ourselves to" /><div className="mt-10 grid gap-5 md:grid-cols-3">{[["Show the evidence", "Claims about a buyer point back to what they said."], ["Ask before changing", "Your records are yours."], ["Say what we lack", "Missing features are stated, not hinted around."]].map(([t, d]) => <div key={t} className="border border-white/15 p-7"><h3 className="h3">{t}</h3><p className="mt-2 text-white/75">{d}</p></div>)}</div></Section>
    <Section tone="cream"><Heading title="How it started" text="From a simple irritation: the hour after a good meeting, spent copying it into other places." /><div className="mt-10"><Cards items={[{ title: "The problem", text: "Admin crowds out selling." }, { title: "The idea", text: "One transcript should produce every follow-on." }, { title: "Where we are", text: "A working product looking for early teams.", href: "/customers" }]} /></div></Section>
    <Section><Heading title="Want to build this with us?" /><p className="mt-8 text-center"><Link href="/careers" className="btn-navy">Careers</Link></p></Section><Cta /></>);
}
