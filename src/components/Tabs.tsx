"use client";
import { useState } from "react";
import Link from "next/link";
import { Visual, type VisualKind } from "./visuals";

export type Tab = { name: string; title: string; text: string; points: string[]; visual: VisualKind; href?: string };

export default function Tabs({ tabs, auto = false }: { tabs: Tab[]; auto?: boolean }) {
  const [i, setI] = useState(0);
  const t = tabs[i];
  return (
    <div>
      <div className="flex overflow-x-auto border border-line bg-white" role="tablist">
        {tabs.map((x, n) => (
          <button key={x.name} role="tab" aria-selected={n === i} onClick={() => setI(n)}
            className={`min-w-32 flex-1 cursor-pointer whitespace-nowrap border-r border-line px-4 py-5 text-[15px] font-semibold last:border-r-0 ${n === i ? "bg-navy text-white" : "text-muted hover:bg-cream"}`}>{x.name}</button>
        ))}
      </div>
      <div className="grid gap-8 border border-t-0 border-line bg-paper p-6 lg:grid-cols-2 lg:p-10">
        <div key={t.name} className="rise">
          <h3 className="serif text-[28px] leading-9">{t.title}</h3>
          <p className="lead mt-3 text-muted">{t.text}</p>
          <ul className="mt-5 space-y-2">{t.points.map((p) => <li key={p}>✓ {p}</li>)}</ul>
          {t.href && <Link href={t.href} className="mt-6 inline-block font-semibold text-blue">Learn More →</Link>}
          <div className="mt-6 flex gap-2">
            <button className="h-9 w-9 cursor-pointer border border-line bg-white" aria-label="Previous" onClick={() => setI((i + tabs.length - 1) % tabs.length)}>←</button>
            <button className="h-9 w-9 cursor-pointer border border-line bg-white" aria-label="Next" onClick={() => setI((i + 1) % tabs.length)}>→</button>
          </div>
        </div>
        <div className="min-w-0"><Visual kind={t.visual} /></div>
      </div>
    </div>
  );
}
