"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import type { State } from "@/app/actions/app";
import { Logo } from "../Logo";

export function ActionForm({ action, children, className, reset }: { action: (s: State, f: FormData) => Promise<State>; children: React.ReactNode; className?: string; reset?: boolean }) {
  const [state, run, pending] = useActionState(action, null);
  const [n, setN] = useState(0);
  React.useEffect(() => { if (reset && state && !state.error) setN((x) => x + 1); }, [state, reset]);
  return (
    <div>
      <form key={n} action={run} className={className} aria-busy={pending}>
        <fieldset disabled={pending} className="contents">{children}</fieldset>
      </form>
      {pending && <p role="status" className="mt-2 text-xs text-blue">Working… AI steps can take up to a minute.</p>}
      {!pending && state?.error && <p role="alert" className="mt-2 text-xs text-[#b42318]">{state.error}</p>}
      {!pending && state?.message && <p role="status" className="mt-2 text-xs text-[#067647]">{state.message}</p>}
      {state?.secret && <code className="mt-2 block break-all border border-line bg-cream p-2 text-xs">{state.secret}</code>}
    </div>
  );
}

export function Submit({ children, className = "btn-navy !h-10" }: { children: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return <button className={className} disabled={pending}>{children}</button>;
}

export function CopyButtons({ text, email }: { text: string; email?: boolean }) {
  const [done, setDone] = useState(false);
  const m = text.match(/^Subject:\s*(.*)\n+/);
  return (
    <div className="flex gap-2">
      <button type="button" className="btn-outline !h-8 !px-3 text-xs" onClick={async () => { await navigator.clipboard.writeText(text); setDone(true); }}>{done ? "Copied" : "Copy"}</button>
      {email && <a className="btn-outline !h-8 !px-3 text-xs" href={`mailto:?subject=${encodeURIComponent(m?.[1] ?? "")}&body=${encodeURIComponent(text.replace(m?.[0] ?? "", "")).slice(0, 1800)}`}>Open in mail app</a>}
    </div>
  );
}

const NAV: [string, [string, string][]][] = [
  ["", [["Ask AfterCall", "/app"], ["Calls", "/app/calls"], ["Deals", "/app/deals"], ["Tasks", "/app/tasks"]]],
  ["Records", [["Accounts", "/app/accounts"], ["Contacts", "/app/contacts"]]],
  ["Execution", [["Emails", "/app/emails"], ["Briefs", "/app/briefs"]]],
  ["Intelligence", [["Insights", "/app/insights"], ["Coaching", "/app/coaching"], ["Sales plays", "/app/plays"], ["Analytics", "/app/analytics"]]],
  ["Workspace", [["Collections", "/app/collections"], ["Templates", "/app/templates"], ["Integrations", "/app/integrations"], ["Settings", "/app/settings"], ["Billing", "/app/billing"]]],
];

export function Shell({ children, org, plan, used, limit, unread, signOut }: { children: React.ReactNode; org: string; plan: string; used: number; limit: number; unread: number; signOut: () => Promise<void> }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (h: string) => (h === "/app" ? path === h : path.startsWith(h));
  return (
    <div className="min-h-screen bg-[#f7f8fa] lg:grid lg:grid-cols-[230px_1fr]">
      <aside className={`${open ? "block" : "hidden"} fixed inset-0 z-40 overflow-y-auto bg-navy p-4 text-white lg:sticky lg:top-0 lg:block lg:h-screen`}>
        <div className="flex items-center justify-between"><Link href="/app"><Logo light /></Link><button className="text-xl lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu">✕</button></div>
        <nav className="mt-6 space-y-5" aria-label="Application">
          {NAV.map(([group, links]) => (
            <div key={group}>
              {group && <p className="px-3 text-[10px] font-semibold uppercase tracking-widest text-white/45">{group}</p>}
              <ul className="mt-1">{links.map(([label, href]) => <li key={href}><Link href={href} onClick={() => setOpen(false)} aria-current={active(href) ? "page" : undefined} className={`block px-3 py-2 ${active(href) ? "bg-white/15 font-semibold" : "text-white/80 hover:bg-white/10"}`}>{label}</Link></li>)}</ul>
            </div>
          ))}
        </nav>
        <div className="mt-6 border border-white/15 p-3 text-xs">
          <p className="font-semibold">{plan} plan</p>
          <p className="mt-1 text-white/70">{used.toLocaleString("en-US")} of {limit.toLocaleString("en-US")} credits used</p>
          <div className="mt-2 h-1.5 bg-white/15"><div className="h-full bg-sky" style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} /></div>
          <Link href="/app/billing" className="mt-2 inline-block text-sky">Upgrade →</Link>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="flex h-14 items-center gap-3 border-b border-line bg-white px-4 lg:px-8">
          <button className="text-xl lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">≡</button>
          <p className="truncate font-semibold">{org}</p>
          <Link href="/app/calls/new" className="btn-navy ml-auto !h-9 !px-3">+ Add a call</Link>
          <Link href="/app/notifications" className="relative px-2" aria-label={`Notifications, ${unread} unread`}>Alerts{unread > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-[#b42318] px-1.5 text-[10px] text-white">{unread}</span>}</Link>
          <form action={signOut}><button className="cursor-pointer text-muted hover:text-ink">Log out</button></form>
        </header>
        <main className="mx-auto max-w-6xl p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
