"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { docsConfig } from "@/lib/docs-config"

const APP = "https://app.metigan.io"
const pages = docsConfig.flatMap((section) => section.items)

// How a docs page ends. The docs home keeps the landing's CTA and footer
// (passed in as `landing`); an article ends with the previous and next pages
// in sidebar order and one thin line, so readers keep reading instead of
// meeting a sales pitch.
export function DocsEnd({ landing }: { landing: ReactNode }) {
  const pathname = usePathname()
  if (pathname === "/docs") return <>{landing}</>

  const i = pages.findIndex((p) => p.href === pathname)
  const prev = i > 0 ? pages[i - 1] : undefined
  const next = i >= 0 && i < pages.length - 1 ? pages[i + 1] : undefined

  return (
    <footer>
      {(prev || next) && (
        <nav aria-label="Pages" className="grid gap-px bg-[var(--gl)] sm:grid-cols-2">
          {prev ? (
            <Link href={prev.href} className="group flex flex-col gap-1.5 bg-background px-6 py-8 md:px-10">
              <span className="flex items-center gap-2 font-mono text-[12px] text-[var(--k-b9a4ff)]">
                <ArrowLeft className="h-3.5 w-3.5" /> Previous
              </span>
              <span className="text-[17px] font-medium tracking-[-0.015em] text-[var(--k-ffffff)] group-hover:underline">{prev.title}</span>
            </Link>
          ) : (
            <span className="hidden bg-background sm:block" />
          )}
          {next ? (
            <Link href={next.href} className="group flex flex-col items-end gap-1.5 bg-background px-6 py-8 text-right md:px-10">
              <span className="flex items-center gap-2 font-mono text-[12px] text-[var(--k-b9a4ff)]">
                Next <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="text-[17px] font-medium tracking-[-0.015em] text-[var(--k-ffffff)] group-hover:underline">{next.title}</span>
            </Link>
          ) : (
            <span className="hidden bg-background sm:block" />
          )}
        </nav>
      )}
      <div className="flex items-center justify-between gap-4 border-t border-[var(--gl)] px-6 py-5 text-[13px] font-light text-[var(--k-958fa6)] md:px-10">
        <span>© {new Date().getFullYear()} Metigan</span>
        <Link href={APP} className="font-medium text-[var(--k-d2c0ff)] hover:underline">
          Go to app
        </Link>
      </div>
    </footer>
  )
}
