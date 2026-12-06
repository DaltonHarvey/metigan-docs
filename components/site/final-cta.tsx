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
      <DraftM />
      <div className="relative flex flex-col items-center gap-6 px-5 text-center">
        <h2 className="m-0 text-[38px] md:text-[64px] font-medium leading-[1.02] tracking-[-0.04em]">
          <span className="silver">Ready to transform your</span> <br className="hidden md:block" />
          <span className="text-[var(--k-ffffff)]">email experience?</span>
        </h2>
        <p className="m-0 max-w-[520px] text-[17px] font-light leading-[1.7] text-[var(--k-d9d3ea)]">
          Start on the free plan today, no credit card needed.
        </p>
        <div className="mt-1.5 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={`${APP}/sign-up`} className="inline-flex h-[52px] items-center justify-center rounded-full bg-[var(--k-ffffff)] px-7 text-[14.5px] font-medium text-[var(--k-1e1033)] shadow-[0_12px_40px_var(--k-a000035)]">
            Start For Free
          </a>
          <a href="https://metigan.io/contact" className="inline-flex h-[52px] items-center justify-center rounded-full bg-[var(--k-a255255255004)] px-[26px] text-[14.5px] font-medium text-[var(--k-edeaf5)] shadow-[inset_0_0_0_1px_var(--k-a255255255012),inset_0_1px_0_var(--k-a255255255008)]">
            Contact sales
          </a>
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2.5 text-[13px] text-[var(--k-a25525525507)]">
          <span className="inline-flex items-center gap-2"><Check className="h-[13px] w-[13px]" strokeWidth={2.2} />Free emails every month</span>
          <span className="inline-flex items-center gap-2"><Check className="h-[13px] w-[13px]" strokeWidth={2.2} />No credit card required</span>
        </div>
      </div>
    </section>
  )
}

// Light mode only (as on the landing): the whole "m" as a drawing. A solid
// outline with a faint fill, the two arch circles as construction lines;
// open at the base, where it fades out (styles: .site-cta-m-draft).
const M_PATH =
  "M84 270V190A70 70 0 0 1 224 190V270H176V190A22 22 0 0 0 132 190V270ZM176 270V150A70 70 0 0 1 316 150V270H268V150A22 22 0 0 0 224 150V270Z"

function DraftM() {
  const line = { vectorEffect: "non-scaling-stroke" as const }
  return (
    <svg className="site-cta-m site-cta-m-draft" viewBox="84 80 232 190" aria-hidden focusable="false">
      <g className="cmd-guide">
        <circle cx="154" cy="190" r="70" style={line} />
        <circle cx="246" cy="150" r="70" style={line} />
      </g>
      <path className="cmd-front" d={M_PATH} style={line} />
    </svg>
  )
}
