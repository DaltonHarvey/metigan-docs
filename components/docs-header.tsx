"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MetiganSymbol } from "@/components/site/brand"
import { Crosses } from "@/components/site/crosses"
import { DocsSearch } from "@/components/docs-search"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { docsConfig } from "@/lib/docs-config"
import { cn } from "@/lib/utils"

export function DocsHeader({ sidebar }: { sidebar?: boolean }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--gl)] bg-background/85 backdrop-blur-xl after:pointer-events-none after:absolute after:-bottom-px after:left-1/2 after:h-px after:w-screen after:-translate-x-1/2 after:bg-[var(--gl)]">
      <div className="flex h-16 items-center justify-between px-5 sm:px-10 lg:px-14">
        {/* Logo and Mobile Menu */}
        <div className="flex items-center space-x-4">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0">
              <SheetHeader className="p-4 border-b border-[var(--gl)]">
                <SheetTitle>Documentation</SheetTitle>
              </SheetHeader>
              <div className="overflow-y-auto h-full py-4">
                {docsConfig.map((section) => (
                  <div key={section.title} className="mb-6 px-4">
                    <h4 className="site-eyebrow mb-3 !text-[11px]">
                      {section.title}
                    </h4>
                    <div className="space-y-1">
                      {section.items.map((item) => {
                        const isActive = pathname === item.href
                        const Icon = item.icon
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={cn(
                              "flex items-center gap-2.5 border-l px-3 py-2 text-[14px] transition-colors",
                              isActive
                                ? "border-[var(--k-8b5cf6)] text-[var(--k-ffffff)]"
                                : "border-[var(--gl)] font-light text-muted-foreground hover:text-foreground"
                            )}
                          >
                            {Icon && <Icon className="h-4 w-4" />}
                            <span>{item.title}</span>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </SheetContent>
          </Sheet>

          <Link href="/" aria-label="Metigan Docs" className="inline-flex items-center gap-2.5 text-[var(--k-ffffff)]">
            <MetiganSymbol className="h-5" />
            <span className="text-[18px] font-semibold tracking-[-0.04em]">metigan</span>
            <span className="hidden sm:inline text-[13px] font-medium text-muted-foreground">Docs</span>
          </Link>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 items-center justify-center max-w-md mx-8">
          <DocsSearch />
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          <div className="md:hidden">
            <DocsSearch compact />
          </div>
          <Link href="https://app.metigan.io" className="site-btn hidden sm:inline-flex">
            Go to App
          </Link>
        </div>
      </div>
      <Crosses top="100%" sidebar={sidebar} />
    </header>
  )
}
