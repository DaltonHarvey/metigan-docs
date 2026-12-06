"use client"

import { usePathname } from "next/navigation"
import { docsConfig } from "@/lib/docs-config"

// Before each page title, the landing's purple-arc label with the page's
// group (Getting Started, Guides...). The sidebar already shows the path.
export function Breadcrumbs() {
  const pathname = usePathname()
  if (pathname === "/docs") return null

  const section =
    docsConfig.find((s) => s.items.some((i) => i.href === pathname))?.title ??
    pathname.split("/").filter(Boolean)[1]?.replace(/-/g, " ") ??
    "Docs"

  return (
    <div className="not-prose mb-5">
      <span className="site-eyebrow">{section}</span>
    </div>
  )
}
