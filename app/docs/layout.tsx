import Link from "next/link"
import { DocsSidebar } from "@/components/docs-sidebar"
import { DocsHeader } from "@/components/docs-header"
import { Breadcrumbs } from "@/components/breadcrumbs"

// The landing's frame: side guides, "+" where lines cross, hatched bands
// under the header and above the footer.
function Crosses({ top }: { top: string }) {
  return (
    <>
      {["0%", "var(--sidebar-w)", "100%"].map((left, i) => (
        <span key={left} className={i === 1 ? "site-x hidden md:block" : "site-x hidden lg:block"} style={{ left, top }} aria-hidden />
      ))}
    </>
  )
}

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <div className="relative flex min-h-screen flex-col border-[var(--gl)] lg:mx-8 lg:border-x">
        <DocsHeader />
        <div className="site-hb flex-none" aria-hidden />
        <div className="flex flex-1">
          <DocsSidebar />
          <main className="flex-1 min-w-0">
            <div className="max-w-4xl mx-auto px-5 sm:px-10 lg:px-14 py-10 md:py-14">
              <Breadcrumbs />
              <article className="prose prose-invert max-w-none prose-headings:font-medium prose-headings:tracking-[-0.03em] prose-h1:text-4xl md:prose-h1:text-5xl prose-h2:text-3xl prose-h3:text-2xl prose-p:font-light prose-p:leading-[1.75] prose-a:text-[#b9a4ff] prose-a:no-underline hover:prose-a:underline prose-pre:bg-transparent prose-code:bg-[rgba(255,255,255,0.06)] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:text-sm prose-code:font-normal prose-code:before:content-none prose-code:after:content-none prose-strong:font-medium prose-hr:border-[var(--gl)]">
                {children}
              </article>
            </div>
          </main>
        </div>
        <div className="site-hb relative flex-none border-t border-[var(--gl)]" aria-hidden>
          <Crosses top="0%" />
        </div>
        <footer className="flex h-14 flex-none items-center justify-between gap-3 px-5 text-[12.5px] text-muted-foreground sm:px-10 lg:px-14">
          <span>© {new Date().getFullYear()} Metigan</span>
          <div className="flex items-center gap-5">
            <Link className="hover:text-foreground" href="https://metigan.io">metigan.io</Link>
            <Link className="hover:text-foreground" href="https://app.metigan.io">Dashboard</Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
