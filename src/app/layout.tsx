import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/newsreader";
import "@fontsource/dm-mono";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://aftercall.space"),
  title: { default: "AfterCall: the AI revenue platform for B2B sales teams", template: "%s | AfterCall" },
  description: "AfterCall analyzes every B2B sales conversation, flags deal risk, decides the next move and automates the follow-through.",
  icons: { icon: "/icon.png", apple: "/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
