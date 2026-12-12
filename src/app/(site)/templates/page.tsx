import type { Metadata } from "next";
import { Banner } from "@/components/Page";
import TemplateBrowser from "@/components/TemplateBrowser";
import { Cta, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Templates" };
export default function Templates() {
  return (<><Banner chip="Templates" title="Prompts and formats ready to copy" text="Use them in AfterCall or anywhere else." /><Section><TemplateBrowser /></Section><Cta /></>);
}
