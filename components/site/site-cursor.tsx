"use client"
import { useEffect, useRef, useState } from "react"

// The landing's mouse cursor (metigan-home-v2 SiteCursor): the arrow tagged "You",
// with the same click ripple. Only for a real mouse (fine pointer that can
// hover); touch screens and reduced motion keep the system cursor. Text fields
// and code blocks keep the I-beam (code is copied), so the arrow hides over them.

const FIELDS = "input, textarea, select, pre, [contenteditable=''], [contenteditable='true']"

export function SiteCursor() {
  // Decided after mount: the server render has no window (no hydration mismatch).
  const [on, setOn] = useState(false)
  useEffect(() => {
    setOn(window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])
  const el = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = el.current
    if (!on || !node) return
    document.documentElement.classList.add("has-cursor")
    let x = -100
    let y = -100
    let frame = 0
    const paint = () => {
      frame = 0
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      x = e.clientX
      y = e.clientY
      const overField = e.target instanceof Element && !!e.target.closest(FIELDS)
      node.style.opacity = overField ? "0" : "1"
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const r = ring.current
      if (!r) return
      // restart the ripple on every press
      r.classList.remove("go")
      void r.offsetWidth
      r.classList.add("go")
    }
    const leave = () => (node.style.opacity = "0")
    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("pointerdown", down, { passive: true })
    document.documentElement.addEventListener("mouseleave", leave)
    window.addEventListener("blur", leave)
    return () => {
      document.documentElement.classList.remove("has-cursor")
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerdown", down)
      document.documentElement.removeEventListener("mouseleave", leave)
      window.removeEventListener("blur", leave)
      cancelAnimationFrame(frame)
    }
  }, [on])

  if (!on) return null
  return (
    <div ref={el} className="site-cursor" aria-hidden="true">
      <span ref={ring} className="site-click" />
      <svg width="24" height="24" viewBox="0 0 24 24">
        <path d="M4.5 2.5v17.2l4.6-4.4 2.9 6.6 2.9-1.3-2.9-6.5h6.3z" fill="#fff" stroke="#0b0a10" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <span className="site-tag">You</span>
    </div>
  )
}
