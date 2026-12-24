import Anthropic from '@anthropic-ai/sdk'
import {
  assistantEnabled,
  MAX_ANSWER,
  MAX_QUESTION,
  MAX_TURNS,
} from '@/lib/assistant/config'
import { allowQuestion } from '@/lib/assistant/limit'
import { SYSTEM } from '@/lib/assistant/prompt'

export const maxDuration = 30

const MODEL = 'claude-opus-5-6'

const fail = (status: number, error: string) => Response.json({ error }, { status })

/** The conversation as sent by the page, or null if it is not one we accept. */
function readMessages(body: unknown): Anthropic.Beta.BetaMessageParam[] | null {
  const list = (body as { messages?: unknown } | null)?.messages
  if (!Array.isArray(list) || list.length === 0 || list.length > MAX_TURNS) return null
  const out: Anthropic.Beta.BetaMessageParam[] = []
  for (const [i, m] of list.entries()) {
    const role = i % 2 === 0 ? 'user' : 'assistant'
    const text = typeof m?.text === 'string' ? m.text.trim() : ''
    if (m?.role !== role || !text) return null
    if (role === 'user' && text.length > MAX_QUESTION) return null
    out.push({ role, content: text.slice(0, MAX_ANSWER) })
  }
  return out.at(-1)?.role === 'user' ? out : null
}

export async function POST(request: Request) {
  if (!assistantEnabled()) return fail(404, 'off')
  // Only this site's own page may spend the key from a browser.
  if (request.headers.get('sec-fetch-site') !== 'same-origin') return fail(403, 'origin')

  const messages = readMessages(await request.json().catch(() => null))
  if (!messages) return fail(400, 'message')

  const ip =
    request.headers.get('x-real-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    'unknown'
  if (!(await allowQuestion(ip))) return fail(429, 'limit')

  const client = new Anthropic({ maxRetries: 1, timeout: 25_000 })
  const stream = client.beta.messages.stream(
    {
      model: MODEL,
      max_tokens: 2000,
      output_config: { effort: 'low' },
      system: [
        { type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } },
        // After the cached part, so a new day does not invalidate it.
        { type: 'text', text: `Today's date is ${new Date().toISOString().slice(0, 10)}.` },
      ],
      messages,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
    },
    { signal: request.signal },
  )

  const events = stream[Symbol.asyncIterator]()
  const encoder = new TextEncoder()

  /** The next piece of answer text, or null at the end. */
  const nextText = async (): Promise<string | null> => {
    for (;;) {
      const { value, done } = await events.next()
      if (done) return null
      if (value.type === 'content_block_delta' && value.delta.type === 'text_delta') {
        return value.delta.text
      }
    }
  }

  // Wait for the first words before answering 200, so a bad key, a spent
  // budget or a refusal reaches the page as an error it can explain.
  let first: string | null
  try {
    first = await nextText()
  } catch (error) {
    if (error instanceof Anthropic.APIError) {
      console.error('ask: API error', error.status, error.requestID)
    } else {
      console.error('ask:', error instanceof Error ? error.name : 'failed')
    }
    return fail(502, 'upstream')
  }
  if (first === null) return fail(502, 'empty')

  let pending: string | null = first
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        const text = pending ?? (await nextText())
        pending = null
        if (text === null) controller.close()
        else controller.enqueue(encoder.encode(text))
      } catch (error) {
        controller.error(error)
      }
    },
    cancel() {
      stream.abort()
    },
  })

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}
