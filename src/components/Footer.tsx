import Link from "next/link";
import { footerColumns } from "@/content/nav";
import { Logo } from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-navy pt-20 pb-10 text-white">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-[1.4fr_repeat(5,1fr)]">
          <div>
            <Link href="/" aria-label="AfterCall home"><Logo light /></Link>
            <p className="mt-3 max-w-xs text-[13px] leading-6 text-white/75">The AI revenue platform for B2B sales teams. Analysis, decisions and follow-through for every conversation.</p>
          </div>
          {footerColumns.map((stack, i) => (
            <div key={i} className="space-y-8">
              {stack.map((c) => (
                <div key={c.title}>
                  <p className="text-xs font-semibold uppercase tracking-wider">{c.title}</p>
                  <ul className="mt-4 space-y-3 text-[13px] text-white/75">
                    {c.links.map((l) => <li key={l.href + l.label}><Link href={l.href} className="hover:text-sky">{l.label}</Link></li>)}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-8 text-xs">
          <p>Copyright {new Date().getFullYear()} AfterCall. All rights reserved.</p>
          <p className="flex gap-6">
            <Link href="/legal/privacy">Privacy Policy</Link>
            <Link href="/legal/cookies">Cookies</Link>
            <Link href="/legal/terms">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
