// Shared inner-page banner, article body and article grid.
import Link from "next/link";
import React from "react";
import type { Article } from "@/content/articles";

export function Banner({ chip, title, text, children }: { chip: string; title: string; text?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-center text-white lg:py-20">
      <div className="grid-texture fade-grid absolute inset-0" />
      <div className="wrap relative">
        <span className="chip-dark">{chip}</span>
        <h1 className="h1 mx-auto mt-4 max-w-3xl lg:text-[48px]">{title}</h1>
        {text && <p className="lead mx-auto mt-4 max-w-2xl text-white/85">{text}</p>}
        {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function Body({ source }: { source: string }) {
  return (
    <div className="prose-a mx-auto max-w-2xl">
      {source.split(/\n\s*\n/).flatMap((block, i) => {
        const lines = block.split("\n");
        const out: React.ReactNode[] = [];
        let bullets: string[] = [];
        const flush = (k: string) => { if (bullets.length) { out.push(<ul key={k}>{bullets.map((b) => <li key={b}>{b}</li>)}</ul>); bullets = []; } };
        lines.forEach((l, j) => {
          if (l.startsWith("- ")) bullets.push(l.slice(2));
          else { flush(`${i}-u${j}`); out.push(l.startsWith("## ") ? <h2 key={`${i}-${j}`}>{l.slice(3)}</h2> : <p key={`${i}-${j}`}>{l}</p>); }
        });
        flush(`${i}-end`);
        return out;
      })}
    </div>
  );
}

export function ArticleGrid({ items, base }: { items: Article[]; base: string }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {items.map((a) => (
        <Link key={a.slug} href={`${base}/${a.slug}`} className="card block bg-paper p-0 transition hover:-translate-y-1 hover:shadow-lg">
          <div className="grid h-40 place-items-center bg-navy grid-texture"><span className="serif px-6 text-center text-2xl text-sky">{a.tag.split(" ·")[0]}</span></div>
          <div className="p-5"><span className="chip">{a.tag}</span><h3 className="h3 mt-3">{a.title}</h3><p className="mt-2 text-muted">{a.summary}</p><span className="mt-4 inline-block font-semibold text-blue">Read →</span></div>
        </Link>
      ))}
    </div>
  );
}
