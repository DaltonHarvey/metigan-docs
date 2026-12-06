import { Check } from "lucide-react"
import { MetiganSymbol } from "@/components/site/brand"

// The landing's closing call to action (metigan-home-v2 FinalCta), the same
// on every page: no box, a line above and below that runs to the side guides,
// the purple glow rising from the bottom and the big faint "m".
const APP = "https://app.metigan.io"

export function FinalCta() {
  return (
    <section className="site-cta relative border-t border-[var(--gl)]">
      <div className="site-cta-bg" aria-hidden />
      <div className="site-cta-grid" aria-hidden />
      <MetiganSymbol className="site-cta-m" />
      <div className="relative flex flex-col items-center gap-6 px-5 text-center">
        <h2 className="m-0 text-[38px] md:text-[64px] font-medium leading-[1.02] tracking-[-0.04em]">
          <span className="silver">Ready to transform your</span> <br className="hidden md:block" />
          <span className="text-white">email experience?</span>
        </h2>
        <p className="m-0 max-w-[520px] text-[17px] font-light leading-[1.7] text-[#d9d3ea]">
          Start on the free plan today, no credit card needed.
        </p>
        <div className="mt-1.5 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={`${APP}/sign-up`} className="inline-flex h-[52px] items-center justify-center rounded-full bg-white px-7 text-[14.5px] font-medium text-[#1e1033] shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
            Start For Free
          </a>
          <a href="https://metigan.io/contact" className="inline-flex h-[52px] items-center justify-center rounded-full bg-[rgba(255,255,255,0.04)] px-[26px] text-[14.5px] font-medium text-[#edeaf5] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12),inset_0_1px_0_rgba(255,255,255,0.08)]">
            Contact sales
          </a>
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2.5 text-[13px] text-[rgba(255,255,255,0.7)]">
          <span className="inline-flex items-center gap-2"><Check className="h-[13px] w-[13px]" strokeWidth={2.2} />Free emails every month</span>
          <span className="inline-flex items-center gap-2"><Check className="h-[13px] w-[13px]" strokeWidth={2.2} />No credit card required</span>
        </div>
      </div>
    </section>
  )
}
