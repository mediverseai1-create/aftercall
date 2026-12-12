import Link from "next/link";
import { footerColumns } from "@/content/nav";

export default function Footer() {
  return (
    <footer className="bg-navy pt-20 pb-10 text-white">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-[1.4fr_repeat(5,1fr)]">
          <div>
            <p className="text-lg font-bold">AfterCall</p>
            <p className="mt-3 max-w-xs text-[13px] leading-6 text-white/75">
              AfterCall handles what comes after a sales conversation: the notes, the email, the record updates and the next step, written in your voice for you to check.
            </p>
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
          <p>© Copyright {new Date().getFullYear()} AfterCall, All Rights Reserved</p>
          <p className="flex gap-6">
            <Link href="/legal/privacy">Privacy Policy</Link>
            <Link href="/legal/privacy#cookies">Cookies</Link>
            <Link href="/legal/terms">Terms &amp; Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
