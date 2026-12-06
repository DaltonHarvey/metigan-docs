import type { ReactNode } from "react"
import { DocsHeader } from "@/components/docs-header"
import { FinalCta } from "@/components/site/final-cta"
import { SiteFooter } from "@/components/site/site-footer"
import { Crosses } from "@/components/site/crosses"
import { DocsEnd } from "@/components/site/docs-end"

// The landing's frame, shared by every page: side guides at the landing's
// width, "+" where lines
// cross, hatched bands under the header and before the closing CTA, then the
// landing's CTA and footer.
export function Frame({ sidebar, children }: { sidebar?: boolean; children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      {/* the side guides sit where the landing's do: a 1208px column centred on
          the page (--guide-w in metigan-home-v2), gone at 1240px and below */}
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1208px] flex-col border-[var(--gl)] min-[1241px]:border-x">
        <DocsHeader sidebar={sidebar} />
        <div className="site-hb flex-none" aria-hidden />
        <div className="flex flex-1">{children}</div>
        <div className="site-hb relative flex-none border-t border-[var(--gl)]" aria-hidden>
          <Crosses top="0%" sidebar={sidebar} />
        </div>
        {sidebar ? (
          <DocsEnd />
        ) : (
          <>
            <FinalCta />
            <SiteFooter />
          </>
        )}
      </div>
    </div>
  )
}
