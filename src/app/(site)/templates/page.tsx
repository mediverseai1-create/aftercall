import type { Metadata } from "next";
import { Banner } from "@/components/Page";
import TemplateBrowser from "@/components/TemplateBrowser";
import { Cta, Heading, Section, Steps } from "@/components/sections";
export const metadata: Metadata = { title: "Templates" };
export default function Templates() {
  return (<><Banner chip="Templates" title="Prompts and formats that put the AI to work" text="Save any of these in your workspace and the AI applies it to every deal." /><Section><TemplateBrowser /></Section>
    <Section tone="white"><Heading title="Put a template to work" /><div className="mt-14"><Steps steps={[{ title: "Save it", text: "Add it under Templates in your workspace as a prompt, email template or summary headings.", visual: "share" }, { title: "Use it", text: "Saved prompts appear on your home page and email templates appear when drafting.", visual: "email" }, { title: "Refine it", text: "Edit the wording until the drafts need less editing.", visual: "summary" }]} /></div></Section><Cta /></>);
}
