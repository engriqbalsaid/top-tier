import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { translate, tx } from "@/i18n/translate";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "404 | Top Tier Technical Services",
  robots: { index: false, follow: true },
};

// Shown for URLs that match no route at all. There is no language in such a URL and
// this page skips the site layout, so it shows English and Arabic side by side.
const ar = (text: string) => translate("ar", text);

const TITLE = tx("This page could not be found");
const BODY = tx("The page may have moved or the address may be wrong. Try one of these, or call us and we will help directly.");
const HOME = tx("Go to the homepage");
const SERVICES = tx("Browse our services");

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-10 bg-white px-5 py-16 text-center text-ink-700">
        <section className="flex max-w-xl flex-col items-center gap-4">
          <p className="text-6xl font-extrabold text-red-700" aria-hidden="true">404</p>
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">{TITLE}</h1>
          <p className="text-base leading-relaxed">
            {BODY}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/" className="inline-flex h-12 items-center rounded-md bg-primary px-6 font-semibold text-white hover:bg-red-700">
              {HOME}
            </Link>
            <Link href="/services" className="inline-flex h-12 items-center rounded-md bg-red-50 px-6 font-semibold text-red-700 hover:bg-red-100">
              {SERVICES}
            </Link>
          </div>
        </section>
        <section lang="ar" dir="rtl" className="flex max-w-xl flex-col items-center gap-4">
          <h2 className="text-2xl font-extrabold text-ink-900">{ar(TITLE)}</h2>
          <p className="text-base leading-relaxed">
            {ar(BODY)}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/ar" className="inline-flex h-12 items-center rounded-md bg-primary px-6 font-semibold text-white hover:bg-red-700">
              {ar(HOME)}
            </Link>
          </div>
        </section>
        <a href={siteConfig.phoneHref} className="font-semibold text-ink-900 hover:text-red-700">
          <span dir="ltr">{siteConfig.phoneDisplay}</span>
        </a>
      </body>
    </html>
  );
}
