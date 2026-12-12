import Link from "next/link";
import type { Metadata } from "next";
import { Banner } from "@/components/Page";
import { Cards, Heading, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Press" };
export default function Press() {
  return (<><Banner chip="Press" title="AfterCall for journalists" text="There is no coverage to list yet. Here are the facts and how to reach us."><Link href="/contact" className="btn-white">Press enquiries</Link></Banner>
    <Section><Heading title="Fact sheet" /><div className="mt-10"><Cards items={[{ title: "What it is", text: "Software that handles the work following sales calls." }, { title: "Who it is for", text: "Sellers, managers and revenue operations in small and mid-sized teams." }, { title: "Pricing", text: "Free, then $47, $57 or $97 per workspace per month.", href: "/pricing" }]} /></div></Section></>);
}
