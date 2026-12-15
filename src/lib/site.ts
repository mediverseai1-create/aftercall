import { headers } from "next/headers";

const local = /localhost|127\.0\.0\.1|\[::1\]/;

/** Public address of the site. Never returns a local address on a live host: falls back to the address the visitor used. */
export async function siteUrl() {
  const env = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
  if (env && !local.test(env)) return env;
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (!host) return env;
  return `${local.test(host) ? "http" : h.get("x-forwarded-proto") ?? "https"}://${host}`;
}
