import Link from "next/link"
import { ArrowRight, type LucideIcon } from "lucide-react"
import { Frame } from "@/components/site/frame"
import { CodeWindow } from "@/components/site/code-window"
import { docsConfig, type DocItem } from "@/lib/docs-config"

// The docs home, in the landing's language: a plain hero with the code that
// sends an email, then the docs themselves as open grids (lines only between
// items, no hover), all taken from the sidebar's own list (lib/docs-config).

const section = (title: string) => docsConfig.find((s) => s.title === title)?.items ?? []

function Head({ label, title, sub }: { label: string; title: string; sub?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="site-eyebrow">{label}</span>
      <h2 className="m-0 text-[32px] md:text-[44px] font-medium leading-[1.06] tracking-[-0.04em] text-[var(--k-ffffff)]">{title}</h2>
      {sub && <p className="m-0 max-w-[560px] text-[15px] font-light leading-[1.7] text-[var(--k-a6a1b5)]">{sub}</p>}
    </div>
  )
}

function Item({ item, icon = true }: { item: DocItem; icon?: boolean }) {
  const Icon = item.icon as LucideIcon | undefined
  return (
    <Link href={item.href} className="flex flex-col gap-2.5 bg-background p-7">
      <span className="flex items-center gap-3">
        {icon && Icon && (
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--k-a159103255014)] text-[var(--k-d2c0ff)]">
            <Icon className="h-4 w-4" strokeWidth={1.8} />
          </span>
        )}
        <b className="text-[16px] font-medium tracking-[-0.015em] text-[var(--k-ffffff)]">{item.title}</b>
        <ArrowRight className="ml-auto h-4 w-4 text-[var(--k-b9a4ff)]" />
      </span>
      {item.description && <p className="m-0 text-[14px] font-light leading-[1.65] text-[var(--k-958fa6)]">{item.description}</p>}
    </Link>
  )
}

function Grid({ items, cols, icon }: { items: DocItem[]; cols: string; icon?: boolean }) {
  return (
    <div className={`grid gap-px border-y border-[var(--gl)] bg-[var(--gl)] ${cols}`}>
      {items.map((i) => (
        <Item key={i.href} item={i} icon={icon} />
      ))}
    </div>
  )
}

export default function Home() {
  const start = section("Getting Started").filter((i) => i.href !== "/docs")
  const guides = section("Guides")
  const sdks = section("Examples")
  const api = section("REST API")

  return (
    <Frame>
      <main className="min-w-0 flex-1">
        <section className="grid items-center gap-12 px-5 py-16 sm:px-10 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:px-14">
          <div className="flex flex-col gap-6">
            <span className="site-eyebrow">Documentation</span>
            <h1 className="m-0 text-[44px] md:text-[68px] font-medium leading-[1.02] tracking-[-0.04em]">
              <span className="silver">Send your first email</span> <em className="text-gradient-brand not-italic">in minutes</em>
            </h1>
            <p className="m-0 max-w-[520px] text-[17px] font-light leading-[1.7] text-[var(--k-a6a1b5)]">
              Guides, SDKs and the REST API for Metigan: transactional email, campaigns, SMTP relay, templates, forms and webhooks.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/docs/quick-start" className="site-btn !h-12 !px-6 !text-[14.5px]">
                Quick Start <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/docs" className="site-btn-ghost !h-12 !px-6 !text-[14.5px]">
                Read the docs
              </Link>
            </div>
          </div>
          <CodeWindow />
        </section>

        <section className="flex flex-col gap-10 pt-8">
          <div className="px-5 sm:px-10 lg:px-14">
            <Head label="Start here" title="Getting started" sub="Install the SDK, get an API key and send a first email." />
          </div>
          <Grid items={start} cols="md:grid-cols-3" />
        </section>

        <div className="site-hb my-24 border-t border-[var(--gl)]" aria-hidden />

        <section className="flex flex-col gap-10">
          <div className="px-5 sm:px-10 lg:px-14">
            <Head label="Guides" title="Guides" sub="How to do the common things, step by step." />
          </div>
          <Grid items={guides} cols="sm:grid-cols-2 lg:grid-cols-4" icon={false} />
        </section>

        <section className="mt-24 grid gap-px border-t border-[var(--gl)] bg-[var(--gl)] lg:grid-cols-2">
          <div className="flex flex-col gap-8 bg-background pt-10">
            <div className="px-5 sm:px-10 lg:px-14">
              <Head label="SDKs" title="Your language" />
            </div>
            <div className="grid grid-cols-2 gap-px border-t border-[var(--gl)] bg-[var(--gl)] sm:grid-cols-3">
              {sdks.map((i) => (
                <Link key={i.href} href={i.href} className="flex items-center justify-between bg-background px-7 py-5 text-[14.5px] text-[var(--k-ffffff)]">
                  {i.title}
                  <ArrowRight className="h-4 w-4 text-[var(--k-b9a4ff)]" />
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-8 bg-background pt-10">
            <div className="px-5 sm:px-10 lg:px-14">
              <Head label="REST API" title="Any stack, over HTTP" />
            </div>
            <div className="flex flex-col gap-px border-t border-[var(--gl)] bg-[var(--gl)]">
              {api.map((i) => (
                <Link key={i.href} href={i.href} className="flex items-center gap-4 bg-background px-7 py-[18px]">
                  <span className="text-[14.5px] text-[var(--k-ffffff)]">{i.title}</span>
                  <span className="hidden text-[13.5px] font-light text-[var(--k-8d899c)] sm:inline">{i.description}</span>
                  <ArrowRight className="ml-auto h-4 w-4 flex-none text-[var(--k-b9a4ff)]" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Frame>
  )
}
