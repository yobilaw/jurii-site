"use client"

import { FileDown } from "lucide-react"

/** Opens the browser's print dialog, where "Save as PDF" makes the file. */
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-violet"
    >
      <FileDown className="size-4" aria-hidden="true" />
      Download PDF
    </button>
  )
}
