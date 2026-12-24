'use client'

/** Opens the assistant. The dialog itself lives once, at the end of the page. */
export default function AskButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      data-print-hide
      onClick={() => window.dispatchEvent(new Event('ask:open'))}
      className="ed-link px-2 py-1 font-medium text-body sm:px-0"
    >
      {label}
    </button>
  )
}
