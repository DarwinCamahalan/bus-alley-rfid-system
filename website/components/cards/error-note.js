/** Inline form error: red left rule on a light red wash, as in the original */
export function ErrorNote({ children }) {
  if (!children) return null
  return (
    <p role="alert" className="border-l-2 border-danger bg-danger-wash px-3 py-2 text-sm text-danger-ink">
      {children}
    </p>
  )
}
