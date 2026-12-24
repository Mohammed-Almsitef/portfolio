'use client'

import { t, type Locale } from '@/lib/locale'
import { useCopyToClipboard } from '@/lib/hooks'

export default function CopyEmail({ email, locale = 'en' }: { email: string; locale?: Locale }) {
  const { copied, copy } = useCopyToClipboard()

  return (
    <span className="flex max-w-full items-center gap-2">
      <a
        href={`mailto:${email}`}
        className="btn-primary inline-flex min-w-0 items-center gap-2 rounded-md px-3.5 py-2.5 font-medium sm:px-5"
      >
        {/* Latin address inside an RTL line: without an explicit direction the
            punctuation drifts to the wrong end. */}
        <span dir="ltr" className="truncate">{email}</span>
      </a>
      <button
        type="button"
        onClick={() => copy(email)}
        className="btn-ghost shrink-0 rounded-md px-3 py-2.5 text-sm text-muted hover:text-text sm:px-3.5"
      >
        {copied ? `${t(locale, 'copied')} ✓` : t(locale, 'copy')}
      </button>
    </span>
  )
}
