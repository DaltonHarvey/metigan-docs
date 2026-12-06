// A "+" where a horizontal line meets the frame and, on docs pages, the
// sidebar line.
export function Crosses({ top, sidebar }: { top: string; sidebar?: boolean }) {
  const at = sidebar ? ["0%", "var(--sidebar-w)", "100%"] : ["0%", "100%"]
  return (
    <>
      {at.map((left) => (
        <span key={left} className={left === "var(--sidebar-w)" ? "site-x hidden md:block" : "site-x hidden min-[1241px]:block"} style={{ left, top }} aria-hidden />
      ))}
    </>
  )
}
