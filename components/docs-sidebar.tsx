"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { docsConfig } from "@/lib/docs-config"
import { ScrollArea } from "@/components/ui/scroll-area"

// Open navigation, as on the landing: one line on the right, no boxes. Each
// group is a purple-arc label; the items hang off a thin line and the current
// page lights that line purple.
export function DocsSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:block w-[var(--sidebar-w)] border-r border-[var(--gl)] shrink-0 sticky top-16 h-[calc(100vh-4rem)] self-start">
      <ScrollArea className="h-full">
        <nav className="flex flex-col gap-8 px-6 py-8">
          {docsConfig.map((section) => (
            <div key={section.title}>
              <h4 className="site-eyebrow mb-3 !text-[11px]">{section.title}</h4>
              <div className="flex flex-col">
                {section.items.map((item) => {
                  const isActive = pathname === item.href
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-2.5 border-l py-[7px] pl-4 pr-2 text-[13.5px] transition-colors",
                        isActive
                          ? "border-[var(--k-8b5cf6)] font-medium text-[var(--k-ffffff)]"
                          : "border-[var(--gl)] font-light text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {Icon && <Icon className={cn("h-[15px] w-[15px] shrink-0", isActive ? "text-[var(--k-b9a4ff)]" : "opacity-70")} strokeWidth={1.8} />}
                      <span className="truncate">{item.title}</span>
                      {item.badge && (
                        <span className="ml-auto rounded-full bg-[var(--k-a159103255018)] px-2 py-0.5 text-[11px] font-medium text-[var(--k-d2c0ff)]">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>
      </ScrollArea>
    </aside>
  )
}
