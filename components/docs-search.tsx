"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { Command } from "cmdk"
import { docsConfig } from "@/lib/docs-config"

// Search in the landing's language: the trigger and the field are the
// landing's rounded search pills (SearchBox in metigan-home-v2), the results sit
// in a panel like the code window, grouped under the landing's eyebrow.
// No glow, no gradients.

function SearchIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#8D899C" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="shrink-0">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  )
}

const kbd =
  "pointer-events-none inline-flex h-[22px] select-none items-center rounded-full px-2 font-mono text-[11px] text-[var(--k-8d899c)] shadow-[inset_0_0_0_1px_var(--k-a25525525501)]"

// compact: the round icon button for the phone header. Only the full one
// listens for ⌘K, so the two never toggle the dialog twice.
export function DocsSearch({ compact = false }: { compact?: boolean }) {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    if (compact) return
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [compact])

  const go = (href: string) => {
    setOpen(false)
    router.push(href)
  }

  return (
    <>
      {compact ? (
        <button
          type="button"
          aria-label="Search documentation"
          onClick={() => setOpen(true)}
          className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[var(--k-a255255255004)] shadow-[inset_0_0_0_1px_var(--k-a25525525501)]"
        >
          <SearchIcon />
        </button>
      ) : (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-[40px] w-full items-center gap-[10px] rounded-full bg-[var(--k-a255255255004)] pl-[16px] pr-[8px] text-left text-[13.5px] text-[var(--k-6f6a80)] shadow-[inset_0_0_0_1px_var(--k-a25525525501)] transition-colors hover:text-[var(--k-a6a1b5)] md:w-56 lg:w-72"
      >
        <SearchIcon />
        <span className="flex-1 truncate">
          <span className="hidden lg:inline">Search documentation…</span>
          <span className="lg:hidden">Search…</span>
        </span>
        <kbd className={`${kbd} hidden sm:inline-flex`}>⌘K</kbd>
      </button>
      )}

      <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 [.light_&]:bg-[rgba(20,16,40,0.22)]" />
          <DialogPrimitive.Content
            className="fixed inset-x-0 top-[12vh] z-50 mx-auto w-[calc(100%-32px)] max-w-[600px] overflow-hidden rounded-[20px] bg-[var(--k-0b0a10)] shadow-[inset_0_0_0_1px_var(--k-a255255255008)] outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
          >
            <DialogPrimitive.Title className="sr-only">Search documentation</DialogPrimitive.Title>
            <DialogPrimitive.Description className="sr-only">Find a page in the Metigan docs</DialogPrimitive.Description>
            <Command loop className="flex flex-col">
              <div className="p-[12px]">
                <label className="flex h-[46px] cursor-text items-center gap-[10px] rounded-full bg-[var(--k-a255255255004)] pl-[18px] pr-[10px] text-[14px] shadow-[inset_0_0_0_1px_var(--k-a25525525501)] transition-shadow focus-within:shadow-[inset_0_0_0_1px_rgba(139,92,246,0.55)]">
                  <SearchIcon />
                  <Command.Input
                    autoFocus
                    placeholder="Search the docs…"
                    className="h-full min-w-0 flex-1 border-0 bg-transparent text-[var(--k-ffffff)] outline-none placeholder:text-[var(--k-6f6a80)]"
                  />
                  <kbd className={kbd}>esc</kbd>
                </label>
              </div>

              <Command.List className="max-h-[min(420px,60vh)] overflow-y-auto overscroll-contain border-t border-[var(--gl)] px-[8px] pb-[8px] [&_[cmdk-group-heading]]:px-[12px] [&_[cmdk-group-heading]]:pb-[6px] [&_[cmdk-group-heading]]:pt-[16px]">
                <Command.Empty className="px-[12px] py-[28px] text-center text-[14px] font-light text-[var(--k-8d899c)]">
                  Nothing matches that. Try another word.
                </Command.Empty>
                {docsConfig.map((section) => (
                  <Command.Group
                    key={section.title}
                    heading={<span className="site-eyebrow">{section.title}</span>}
                  >
                    {section.items.map((item) => (
                      <Command.Item
                        key={item.href}
                        value={`${item.title} ${item.description || ""} ${section.title}`}
                        onSelect={() => go(item.href)}
                        className="flex cursor-pointer items-baseline gap-3 rounded-[12px] px-[12px] py-[10px] data-[selected=true]:bg-[var(--k-a255255255006)]"
                      >
                        <span className="shrink-0 text-[14px] font-medium text-[var(--k-ffffff)]">{item.title}</span>
                        {item.description && (
                          <span className="min-w-0 truncate text-[13px] font-light text-[var(--k-8d899c)]">{item.description}</span>
                        )}
                        {item.badge && (
                          <span className="ml-auto shrink-0 font-mono text-[11px] text-[var(--k-b9a4ff)]">{item.badge}</span>
                        )}
                      </Command.Item>
                    ))}
                  </Command.Group>
                ))}
              </Command.List>

              <div className="flex items-center gap-4 border-t border-[var(--gl)] px-[20px] py-[10px] font-mono text-[11px] text-[var(--k-6f6a80)]">
                <span>↑↓ to move</span>
                <span>↵ to open</span>
                <span className="ml-auto hidden sm:inline">⌘K to toggle</span>
              </div>
            </Command>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  )
}
