import Link from "next/link"
import { ArrowRight, type LucideIcon } from "lucide-react"
import { Frame } from "@/components/site/frame"
import { CodeWindow } from "@/components/site/code-window"
import { docsConfig, type DocItem } from "@/lib/docs-config"

// The docs home, laid out like metigan.io's home (metigan-home-v2): the
// landing's 1160px container (.wrap), 136px between sections (.sec), centred
// section heads (eyebrow, 50px title, 17px lead, 64px to the grid), hatched
// bands between groups, and grids of 40px cells divided by thin lines (none
// above or below a grid), four
// or three across like the landing's .kc-row4 / .kc-row3, one below 980px.
// Every item comes from the sidebar's own list (lib/docs-config).

const section = (title: string) => docsConfig.find((s) => s.title === title)?.items ?? []

const wrap = "mx-auto w-full max-w-[1160px] px-5 min-[981px]:px-10"
const sec = "py-20 min-[861px]:py-[88px] min-[981px]:py-[136px]"
// only lines between the items, none above or below the grid
const grid = "mt-16 grid gap-px bg-[var(--gl)]"

function Head({ label, title, sub }: { label: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto flex max-w-[760px] flex-col items-center gap-4 text-center">
      <span className="site-eyebrow">{label}</span>
      <h2 className="m-0 text-[32px] font-medium leading-[1.06] tracking-[-0.04em] text-[var(--k-ffffff)] min-[861px]:text-[36px] min-[981px]:text-[50px]">{title}</h2>
      {sub && <p className="m-0 text-[17px] font-light leading-[1.7] text-[var(--k-a6a1b5)]">{sub}</p>}
    </div>
  )
}

function Band() {
  return <div className="site-hb border-t border-[var(--gl)]" aria-hidden />
}

// the landing's cell (.kc-item): 40px, 32px by 24px on phones
function Item({ item, icon = true }: { item: DocItem; icon?: boolean }) {
  const Icon = item.icon as LucideIcon | undefined
  return (
    <Link href={item.href} className="group flex flex-col bg-background px-6 py-8 transition-colors hover:bg-[var(--k-a255255255004)] min-[981px]:p-10">
      {icon && Icon && (
        <span className="mb-7 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--k-a159103255014)] text-[var(--k-d2c0ff)]">
          <Icon className="h-5 w-5" strokeWidth={1.5} />
        </span>
      )}
      <b className="text-[18px] font-medium leading-[1.3] tracking-[-0.015em] text-[var(--k-ffffff)]">{item.title}</b>
      {item.description && <p className="mb-0 mt-2 text-[15px] font-light leading-[1.65] text-[var(--k-958fa6)]">{item.description}</p>}
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13px] text-[var(--k-d2c0ff)]">
        Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}

export default function Home() {
  const start = section("Getting started")
  const guides = section("Guides")
  const sdks = section("Examples")
  const api = section("REST API")

  return (
    <Frame>
      <main className="min-w-0 flex-1">
        {/* hero, centred like the landing's: title, lead, buttons, then the code */}
        <section>
          <div className={`${wrap} flex flex-col items-center pb-16 pt-20 min-[981px]:pb-24 min-[981px]:pt-32`}>
            <div className="flex flex-col items-center gap-7 text-center">
              <span className="site-eyebrow">Documentation</span>
              <h1 className="m-0 text-[44px] font-medium leading-[1.02] tracking-[-0.035em] min-[861px]:text-[46px] min-[981px]:text-[74px]">
                <span className="silver">Send your first email</span>
                <br />
                <em className="text-gradient-brand not-italic">in minutes</em>
              </h1>
              <p className="m-0 max-w-[620px] text-[18px] font-light leading-[1.7] text-[var(--k-a6a1b5)]">
                Guides, SDKs and the REST API for Metigan: transactional email, campaigns, SMTP relay, templates, forms and webhooks.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/docs/quick-start" className="site-btn !h-[52px] !px-7 !text-[14.5px]">
                  Quick Start <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/docs" className="site-btn-ghost !h-[52px] !px-6 !text-[14.5px]">
                  Read the docs
                </Link>
              </div>
            </div>
            <div className="mt-[72px] w-full max-w-[860px] text-left">
              <CodeWindow />
            </div>
          </div>
        </section>

        <Band />

        <section className={sec}>
          <div className={wrap}>
            <Head label="Start here" title="Getting started" sub="Install the SDK, get an API key and send a first email." />
            <div className={`${grid} min-[981px]:grid-cols-4`}>
              {start.map((i) => <Item key={i.href} item={i} />)}
            </div>
          </div>
        </section>

        <section className={`${sec} border-t border-[var(--gl)]`}>
          <div className={wrap}>
            <Head label="Guides" title="Guides" sub="How to do the common things, step by step." />
            <div className={`${grid} min-[981px]:grid-cols-4`}>
              {guides.map((i) => <Item key={i.href} item={i} icon={false} />)}
            </div>
          </div>
        </section>

        <Band />

        <section className={sec}>
          <div className={wrap}>
            <Head label="SDKs" title="Your language" sub="Working examples for each SDK and framework." />
            <div className={`${grid} min-[981px]:grid-cols-3`}>
              {sdks.map((i) => <Item key={i.href} item={i} icon={false} />)}
            </div>
          </div>
        </section>

        <section className={`${sec} border-t border-[var(--gl)]`}>
          <div className={wrap}>
            <Head label="REST API" title="Any stack, over HTTP" sub="Every endpoint, with the request and the response." />
            <div className="mt-16 flex flex-col gap-px bg-[var(--gl)]">
              {api.map((i) => (
                <Link key={i.href} href={i.href} className="group flex items-center gap-4 bg-background px-6 py-5 transition-colors hover:bg-[var(--k-a255255255004)] min-[981px]:px-10">
                  <span className="text-[15px] font-medium text-[var(--k-ffffff)]">{i.title}</span>
                  <span className="hidden text-[14px] font-light text-[var(--k-8d899c)] sm:inline">{i.description}</span>
                  <ArrowRight className="ml-auto h-4 w-4 flex-none text-[var(--k-b9a4ff)] transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Frame>
  )
}
