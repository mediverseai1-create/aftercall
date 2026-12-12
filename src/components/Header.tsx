"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { productMenu, resourcesMenu, servicesMenu, type NavColumn } from "@/content/nav";
import { Logo } from "./Logo";

function Columns({ cols }: { cols: NavColumn[] }) {
  return (
    <div className="grid gap-8" style={{ gridTemplateColumns: `repeat(${cols.length}, minmax(0,1fr))` }}>
      {cols.map((c) => (
        <div key={c.title}>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">{c.title}</p>
          {c.blurb && <p className="serif mt-1 text-lg">{c.blurb}</p>}
          <ul className="mt-3 space-y-1">
            {c.links.map((l) => (
              <li key={l.href + l.label}>
                <Link href={l.href} className="block px-2 py-1.5 -mx-2 hover:bg-cream">
                  <span className="block font-medium">{l.label}</span>
                  {l.note && <span className="block text-xs text-muted">{l.note}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const menus: { key: string; label: string; cols: NavColumn[]; width: string }[] = [
  { key: "product", label: "Product", cols: productMenu, width: "w-[940px]" },
  { key: "services", label: "Services", cols: [{ title: "By role", links: servicesMenu }], width: "w-[340px]" },
  { key: "resources", label: "Resources", cols: resourcesMenu, width: "w-[700px]" },
];

export default function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMobile(false); } };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const drop = (m: (typeof menus)[number]) => (
    <div key={m.key} className="relative" onMouseEnter={() => setOpen(m.key)} onMouseLeave={() => setOpen(null)}>
      <button className="flex cursor-pointer items-center gap-1.5 px-2 py-6 text-white" aria-expanded={open === m.key}
        onClick={() => setOpen(open === m.key ? null : m.key)}>
        {m.label}<span className={`text-[10px] transition-transform ${open === m.key ? "rotate-180" : ""}`}>▼</span>
      </button>
      {open === m.key && (
        <div className={`absolute top-full z-50 border border-line bg-white p-6 text-ink shadow-2xl ${m.width} ${m.key === "product" ? "-left-40" : "-left-10"} max-w-[94vw]`}>
          <Columns cols={m.cols} />
        </div>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 bg-navy">
      <div className="wrap flex h-20 items-center justify-between">
        <div className="flex items-center gap-10">
          <Link href="/" aria-label="AfterCall home"><Logo light /></Link>
          <nav className="hidden items-center gap-3 lg:flex" aria-label="Main">
            {drop(menus[0])}{drop(menus[1])}
            <Link href="/pricing" className="px-2 text-white hover:text-sky">Pricing</Link>
            {drop(menus[2])}
            <Link href="/about" className="px-2 text-white hover:text-sky">About</Link>
          </nav>
        </div>
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link href="/login" className="mr-4 text-white hover:text-sky">Login</Link>
          <Link href="/signup" className="btn-ghost">Start team trial</Link>
          <Link href="/book-a-demo" className="btn-white">Book a Demo</Link>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded border border-white text-xl text-white lg:hidden" onClick={() => setMobile(!mobile)} aria-label="Menu" aria-expanded={mobile}>
          {mobile ? "✕" : "≡"}
        </button>
      </div>
      {mobile && (
        <nav className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-white/10 bg-white px-6 py-4 lg:hidden" aria-label="Mobile">
          {menus.map((m) => (
            <details key={m.key} className="border-b border-line py-3">
              <summary className="cursor-pointer text-base font-medium">{m.label}</summary>
              <div className="mt-4 space-y-6">{m.cols.map((c) => <Columns key={c.title} cols={[c]} />)}</div>
            </details>
          ))}
          <Link href="/pricing" className="block border-b border-line py-3 text-base font-medium">Pricing</Link>
          <Link href="/about" className="block border-b border-line py-3 text-base font-medium">About</Link>
          <Link href="/login" className="block py-3 text-base font-medium">Login</Link>
          <div className="flex flex-wrap gap-3 py-3">
            <Link href="/signup" className="btn-navy">Start team trial</Link>
            <Link href="/book-a-demo" className="btn-outline">Book a Demo</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
