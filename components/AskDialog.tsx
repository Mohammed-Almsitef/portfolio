'use client'

import { Fragment, useEffect, useRef, useState } from 'react'
import { t, type Locale } from '@/lib/locale'

type Turn = { role: 'user' | 'assistant'; text: string }
type Problem = 'limit' | 'error' | null

/** Must stay odd and no longer than the server accepts: it starts and ends on a question. */
const SENT_TURNS = 11
const EMAIL = /([\w.+-]+@[\w-]+\.[\w.-]*\w)/

/** Plain text, with email addresses made clickable. */
function Answer({ text }: { text: string }) {
  return text.split(EMAIL).map((part, i) =>
    i % 2 ? (
      <a key={i} href={`mailto:${part}`} dir="ltr" className="underline underline-offset-4">
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

/**
 * The site's AI assistant, in a native <dialog> like the command menu. The
 * conversation lives only in this component: a reload clears it.
 */
export default function AskDialog({ locale, email }: { locale: Locale; email: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const [turns, setTurns] = useState<Turn[]>([])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<Problem>(null)

  useEffect(() => {
    const open = () => {
      if (!dialogRef.current?.open) dialogRef.current?.showModal()
      requestAnimationFrame(() => inputRef.current?.focus())
    }
    window.addEventListener('ask:open', open)
    return () => {
      window.removeEventListener('ask:open', open)
      abortRef.current?.abort()
    }
  }, [])

  // Keep the newest words in view while an answer arrives.
  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [turns, busy, problem])

  const ask = async (question: string) => {
    const text = question.trim()
    if (!text || busy) return
    const history: Turn[] = [...turns, { role: 'user', text }]
    setTurns(history)
    setDraft('')
    setProblem(null)
    setBusy(true)
    inputRef.current?.focus()

    const abort = new AbortController()
    abortRef.current = abort
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-SENT_TURNS) }),
        signal: abort.signal,
      })
      if (!res.ok || !res.body) throw new Error(res.status === 429 ? 'limit' : 'error')
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader()
      let answer = ''
      for (;;) {
        const { value, done } = await reader.read()
        if (done) break
        answer += value
        setTurns([...history, { role: 'assistant', text: answer }])
      }
      if (!answer.trim()) throw new Error('error')
    } catch (e) {
      // Take the failed question back out, so the conversation stays in
      // question-and-answer pairs, and return it to the box to try again.
      setTurns(turns)
      if (!abort.signal.aborted) {
        setDraft(text)
        setProblem(e instanceof Error && e.message === 'limit' ? 'limit' : 'error')
      }
    } finally {
      setBusy(false)
    }
  }

  const examples = (['askExample1', 'askExample2', 'askExample3'] as const).map((k) => t(locale, k))
  const waiting = busy && turns.at(-1)?.role === 'user'

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="ask-title"
      data-print-hide
      onClose={() => abortRef.current?.abort()}
      onClick={(e) => {
        if (e.target === dialogRef.current) dialogRef.current?.close()
      }}
      className="m-0 mx-auto mb-0 mt-auto w-full max-w-none rounded-t-xl border border-border bg-elevated p-0 text-text shadow-2xl backdrop:bg-black/50 sm:my-auto sm:w-[min(92vw,36rem)] sm:rounded-xl"
    >
      <div className="flex h-[85dvh] flex-col sm:h-[min(80dvh,38rem)]">
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3">
          <h2 id="ask-title" className="font-display text-base font-semibold">
            {t(locale, 'askTitle')}
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="-me-2 rounded-md px-2 py-2 text-sm text-muted hover:text-text"
          >
            {t(locale, 'askClose')}
          </button>
        </div>

        <div ref={logRef} tabIndex={0} className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
          <p className="text-sm leading-relaxed text-body">{t(locale, 'askIntro')}</p>
          {turns.length === 0 && !busy && (
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {examples.map((q) => (
                <li key={q}>
                  <button
                    type="button"
                    onClick={() => ask(q)}
                    className="w-full py-3 text-start text-sm font-medium hover:text-accent"
                  >
                    {q}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div role="log" aria-busy={busy} className="space-y-5 pt-5">
            {turns.map((turn, i) =>
              turn.role === 'user' ? (
                <p key={i} dir="auto" className="border-s-2 border-accent ps-3 text-sm font-semibold [overflow-wrap:anywhere]">
                  <span className="sr-only">{t(locale, 'askYou')}: </span>
                  {turn.text}
                </p>
              ) : (
                <p key={i} dir="auto" className="whitespace-pre-line text-[0.9375rem] leading-relaxed text-body [overflow-wrap:anywhere]">
                  <Answer text={turn.text} />
                </p>
              ),
            )}
            {waiting && <p className="text-sm text-muted">{t(locale, 'askThinking')}</p>}
          </div>
          {problem && (
            <p role="alert" className="mt-5 text-sm text-[rgb(var(--tone-rose))]">
              {t(locale, problem === 'limit' ? 'askLimit' : 'askError')}{' '}
              <a href={`mailto:${email}`} dir="ltr" className="underline underline-offset-4">
                {email}
              </a>
            </p>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            ask(draft)
          }}
          className="border-t border-border px-5 pb-4 pt-4"
        >
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              dir="auto"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={500}
              autoComplete="off"
              enterKeyHint="send"
              aria-label={t(locale, 'askPlaceholder')}
              placeholder={t(locale, 'askPlaceholder')}
              // 16px, or iPhones zoom the page when the box is tapped.
              className="min-w-0 flex-1 rounded-xl border border-border bg-bg px-4 py-3 text-base text-text placeholder:text-muted focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy || !draft.trim()}
              className="btn-primary shrink-0 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-60"
            >
              {t(locale, 'askSend')}
            </button>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted">{t(locale, 'askNote')}</p>
        </form>
      </div>
    </dialog>
  )
}
