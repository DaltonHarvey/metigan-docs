"use client"

import type { ReactNode } from "react"
import { usePathname } from "next/navigation"
import { DocsSidebar } from "@/components/docs-sidebar"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { Frame } from "@/components/site/frame"

// /docs is the docs' landing page: it takes the landing's frame (no sidebar,
// the landing's container, CTA and footer) and lays itself out. Every other
// docs page keeps the sidebar and the reading column.
export function DocsShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  if (pathname === "/docs") {
    return (
      <Frame>
        <main className="min-w-0 flex-1">{children}</main>
      </Frame>
    )
  }

  return (
    <Frame sidebar>
      <DocsSidebar />
      <main className="flex-1 min-w-0">
        <div className="max-w-4xl mx-auto px-5 sm:px-10 lg:px-14 py-10 md:py-14">
          <Breadcrumbs />
          <article className="prose prose-invert max-w-none prose-headings:font-medium prose-headings:tracking-[-0.03em] prose-h1:text-4xl md:prose-h1:text-5xl prose-h2:text-3xl prose-h3:text-2xl prose-p:font-light prose-p:leading-[1.75] prose-a:text-[var(--k-b9a4ff)] prose-a:no-underline hover:prose-a:underline prose-pre:bg-transparent prose-code:bg-[var(--k-a255255255006)] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:text-sm prose-code:font-normal prose-code:before:content-none prose-code:after:content-none prose-strong:font-medium prose-hr:border-[var(--gl)]">
            {children}
          </article>
        </div>
      </main>
    </Frame>
  )
}
