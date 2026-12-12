import Link from "next/link";
import React from "react";
import { Visual, type VisualKind } from "./visuals";

export function Actions({ dark = true, primary = ["Start team trial", "/signup"], secondary = ["Book a Demo", "/book-a-demo"] }: { dark?: boolean; primary?: string[]; secondary?: string[] }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Link href={primary[1]} className={dark ? "btn-ghost" : "btn-outline"}>{primary[0]}</Link>
      <Link href={secondary[1]} className={dark ? "btn-white" : "btn-navy"}>{secondary[0]}</Link>
    </div>
  );
}

export function Hero({ chip, title, accent, text, children, actions = true }: { chip: string; title: string; accent?: string; text: string; children?: React.ReactNode; actions?: boolean }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="grid-texture fade-grid absolute inset-y-0 right-0 w-2/3" />
      <div className={`wrap relative grid items-center gap-12 py-16 lg:min-h-[500px] lg:py-20 ${children ? "lg:grid-cols-2 lg:gap-[118px]" : ""}`}>
        <div className={`rise ${children ? "" : "max-w-2xl"}`}>
          <span className="chip-dark">{chip}</span>
          <h1 className="h1 mt-4">{title} {accent && <span className="text-sky lg:block">{accent}</span>}</h1>
          <p className="lead mt-5 max-w-xl text-white/95">{text}</p>
          {actions && <div className="mt-10"><Actions /></div>}
        </div>
        {children && <div className="rise min-w-0">{children}</div>}
      </div>
    </section>
  );
}

// The black band and outlined strip under each hero. Lists accepted inputs rather than customer logos.
export function Band({ text = "Bring the conversations you already record", items = ["Zoom transcripts", "Google Meet", "Microsoft Teams", ".VTT / .SRT files", "Audio uploads", "Pasted notes"] }: { text?: string; items?: string[] }) {
  return (
    <div className="bg-navy">
      <p className="border-y border-[#1d5b8f] bg-black px-4 py-3 text-center font-mono text-sm uppercase tracking-wide text-white">{text}</p>
      <ul className="grid grid-cols-2 border-b border-[#1d5b8f] sm:grid-cols-3 lg:grid-cols-6">
        {items.map((i) => <li key={i} className="border-r border-[#1d5b8f] px-3 py-6 text-center text-[15px] font-semibold text-white">{i}</li>)}
      </ul>
    </div>
  );
}

export function Heading({ chip, title, accent, text, dark }: { chip?: string; title: string; accent?: string; text?: string; dark?: boolean }) {
  return (
    <div className="mx-auto max-w-[860px] text-center">
      {chip && <span className="chip mb-5 rounded-full">{chip}</span>}
      <h2 className={`h2 ${dark ? "text-white" : ""}`}>{title} {accent && <span className={dark ? "text-sky" : "text-blue"}>{accent}</span>}</h2>
      {text && <p className={`lead mt-6 ${dark ? "text-white/80" : "text-muted"}`}>{text}</p>}
    </div>
  );
}

export type RowData = { chip: string; title: string; text: string; ticks: string[]; visual: VisualKind; example?: string };

export function Rows({ rows }: { rows: RowData[] }) {
  return (
    <div className="space-y-20 lg:space-y-28">
      {rows.map((r, i) => (
        <div key={r.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[110px]">
          <div className={i % 2 ? "lg:order-2" : ""}>
            <span className="chip">▦ {r.chip}</span>
            <h2 className="h2 mt-4">{r.title}</h2>
            <p className="lead mt-5 text-muted">{r.text}</p>
            <ul className="mt-6 space-y-3">
              {r.ticks.map((t) => <li key={t} className="flex gap-3"><span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-blue text-[10px] text-white">✓</span>{t}</li>)}
            </ul>
            {r.example && (
              <figure className="mt-8">
                <figcaption className="text-sm font-semibold">Try asking</figcaption>
                <blockquote className="mt-3 border-l-2 border-line pl-4 text-[15px] text-muted">“{r.example}”</blockquote>
              </figure>
            )}
          </div>
          <div className={`min-w-0 ${i % 2 ? "lg:order-1" : ""}`}><Visual kind={r.visual} /></div>
        </div>
      ))}
    </div>
  );
}

export function Cards({ items, cols = 3, cross }: { items: { title: string; text: string; href?: string }[]; cols?: 2 | 3 | 4; cross?: boolean }) {
  const c = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <div className={`grid gap-5 ${c}`}>
      {items.map((x) => {
        const body = (
          <>
            {cross && <span className="mb-5 grid h-9 w-9 place-items-center rounded-full bg-[#fee4e2] text-[#b42318]">✕</span>}
            <h3 className="h3">{x.title}</h3>
            <p className="mt-2 leading-6 text-muted">{x.text}</p>
            {x.href && <span className="mt-4 inline-block font-semibold text-blue">Learn More →</span>}
          </>
        );
        return x.href
          ? <Link key={x.title} href={x.href} className="card block bg-paper p-7 transition hover:-translate-y-1 hover:shadow-lg">{body}</Link>
          : <div key={x.title} className="card bg-paper p-7">{body}</div>;
      })}
    </div>
  );
}

export function Steps({ steps }: { steps: { title: string; text: string; visual: VisualKind }[] }) {
  return (
    <div className="space-y-16">
      {steps.map((s, i) => (
        <div key={s.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
          <div className={i % 2 ? "lg:order-2" : ""}>
            <span className="grid h-9 w-9 place-items-center border border-line bg-paper font-mono">{i + 1}</span>
            <h3 className="serif mt-4 text-[28px] leading-9">{s.title}</h3>
            <p className="lead mt-3 text-muted">{s.text}</p>
          </div>
          <div className={`min-w-0 ${i % 2 ? "lg:order-1" : ""}`}><Visual kind={s.visual} /></div>
        </div>
      ))}
    </div>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-line border-y border-line">
      {items.map(([q, a]) => (
        <details key={q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold">{q}<span className="text-xl text-blue group-open:rotate-45">+</span></summary>
          <p className="mt-3 leading-7 text-muted">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Stack() {
  const items = [
    { title: "Integrations", href: "/integrations", text: "Bring in transcripts, recordings and contact lists. Send updates back out as CSV, webhooks or Slack messages.", art: <div className="grid grid-cols-4 gap-2">{["Zoom", "Meet", "Teams", "Slack", "VTT", "CSV", "Zoho", "Hook"].map((x) => <span key={x} className="grid h-12 place-items-center border border-white/15 text-[11px] text-white">{x}</span>)}</div> },
    { title: "MCP", href: "/integrations#mcp", text: "Give your AI agents the same deal history your team sees, so their answers rest on what buyers actually said.", art: <div className="flex items-center justify-center gap-3 text-xs"><span className="bg-white px-3 py-2 text-ink">Your agent</span><span className="text-sky">⇄</span><span className="bg-sky px-3 py-2 text-navy">AfterCall</span></div> },
    { title: "API", href: "/integrations#api", text: "Read deals and calls, or push transcripts in from your own tools, with workspace API keys.", art: <pre className="overflow-hidden text-[11px] leading-5 text-sky">{"POST /api/v1/calls\nAuthorization: Bearer ac_…\n{ \"title\": \"Discovery\",\n  \"transcript\": \"…\" }"}</pre> },
    { title: "Security and control", href: "/security", text: "Row-level isolation between workspaces, encrypted connections, role-based access and revocable keys.", art: <div className="text-center text-4xl text-sky">⛨</div> },
  ];
  return (
    <section className="bg-paper py-20">
      <div className="wrap">
        <Heading title="Everything you know about a deal, in one place" text="AfterCall collects the context from your conversations and puts it to work wherever your team already is." />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {items.map((x) => (
            <Link key={x.title} href={x.href} className="card group block">
              <div className="grid h-52 place-content-center bg-navy grid-texture p-6">{x.art}</div>
              <h3 className="mt-5 text-lg font-semibold">{x.title}</h3>
              <p className="mt-2 leading-6 text-muted">{x.text}</p>
              <span className="mt-3 inline-block font-semibold text-blue group-hover:underline">Learn More →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Cta({ title = "Try AfterCall on your next call", text = "Less typing after the meeting, fewer guesses before the next one." }: { title?: string; text?: string }) {
  return (
    <section className="bg-cream py-16">
      <div className="wrap">
        <div className="grid-cream border border-line px-6 py-16 text-center">
          <h2 className="h2">{title}</h2>
          <p className="lead mt-3 text-muted">{text}</p>
          <div className="mt-8 flex justify-center"><Actions dark={false} /></div>
        </div>
      </div>
    </section>
  );
}

export function Section({ tone = "paper", children, id }: { tone?: "paper" | "cream" | "navy" | "white"; children: React.ReactNode; id?: string }) {
  const c = { paper: "bg-paper", cream: "bg-cream", navy: "bg-navy text-white", white: "bg-white" }[tone];
  return <section id={id} className={`py-16 lg:py-24 ${c}`}><div className="wrap">{children}</div></section>;
}
