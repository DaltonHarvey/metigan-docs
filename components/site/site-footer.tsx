import Link from "next/link"
import { MetiganSymbol } from "@/components/site/brand"

// The landing's footer (metigan-home-v2 Footer), with its links pointing back
// to metigan.io. Shared by every page of the docs.
const SITE = "https://metigan.io"

const COLS: { title: string; links: [string, string][] }[] = [
  {
    title: "Email Features",
    links: [
      ["Transactional Emails", `${SITE}/developers`],
      ["Broadcast Campaigns", SITE],
      ["Intelligent Scheduling", SITE],
    ],
  },
  {
    title: "Developer Tools",
    links: [
      ["Documentation", "/docs"],
      ["SMTP Integration", "/docs/guides/smtp"],
      ["Event Webhooks", "/docs/api/webhooks"],
      ["Advanced Analytics", SITE],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Pricing", `${SITE}/pricing`],
      ["Guides", `${SITE}/resources`],
      ["Blog", `${SITE}/blog`],
    ],
  },
  {
    title: "Company",
    links: [
      ["Contact sales", `${SITE}/contact`],
      ["Support", "mailto:support@metigan.io"],
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="px-5 pb-10 pt-16 sm:px-10 lg:px-14">
      <div className="grid grid-cols-2 gap-7 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] md:gap-8">
        <div className="col-span-2 flex flex-col gap-4 md:col-span-1">
          <Link href="/" aria-label="Metigan" className="inline-flex items-center gap-[9px] text-[var(--k-ffffff)]">
            <MetiganSymbol className="h-[18px]" />
            <span className="text-[17px] font-semibold tracking-[-0.04em]">metigan</span>
          </Link>
          <span className="text-[12px] text-[var(--k-6f6a80)]">English · Português</span>
        </div>
        {COLS.map((c) => (
          <div key={c.title} className="flex flex-col gap-3 text-[13.5px] font-light text-[var(--k-8d899c)]">
            <b className="mb-1.5 font-medium text-[var(--k-ffffff)]">{c.title}</b>
            {c.links.map(([label, href]) => (
              <Link key={label} href={href} className="hover:text-[var(--k-ffffff)]">
                {label}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-12 text-[12.5px] text-[var(--k-6f6a80)]">© {new Date().getFullYear()} Metigan. All rights reserved.</div>
    </footer>
  )
}
