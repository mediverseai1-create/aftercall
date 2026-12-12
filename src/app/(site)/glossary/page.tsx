import type { Metadata } from "next";
import { glossary } from "@/content/articles";
import { Banner } from "@/components/Page";
import { Cta, Section } from "@/components/sections";
export const metadata: Metadata = { title: "Sales glossary" };
export default function Glossary() {
  const letters = [...new Set(glossary.map(([t]) => t[0].toUpperCase()))];
  return (<><Banner chip="Glossary" title="Sales terms, explained plainly" />
    <Section><nav className="flex flex-wrap justify-center gap-2" aria-label="Letters">{letters.map((l) => <a key={l} href={`#${l}`} className="grid h-9 w-9 place-items-center border border-line bg-white font-mono">{l}</a>)}</nav>
      <div className="mx-auto mt-10 max-w-3xl">{letters.map((l) => <div key={l} id={l} className="scroll-mt-24 border-t border-line py-6"><h2 className="h3 text-blue">{l}</h2><dl className="mt-3 space-y-4">{glossary.filter(([t]) => t[0].toUpperCase() === l).map(([t, d]) => <div key={t}><dt className="font-semibold">{t}</dt><dd className="mt-1 text-muted">{d}</dd></div>)}</dl></div>)}</div></Section><Cta /></>);
}
