import 'server-only'
import { createHash } from 'node:crypto'
import { countHit, storeConfigured } from '@/lib/manager/store'
import { ALL_VISITORS_DAY, PER_VISITOR_HOUR } from './config'

/**
 * Counts in Redis when the store is set up. Without it, each server instance
 * counts for itself, which only slows a determined visitor down; the monthly
 * spending cap on the API key is the hard limit either way.
 */
const local = new Map<string, { n: number; until: number }>()

function countLocally(key: string, seconds: number): number {
  const now = Date.now()
  if (local.size > 5000) local.clear()
  const hit = local.get(key)
  if (!hit || hit.until < now) {
    local.set(key, { n: 1, until: now + seconds * 1000 })
    return 1
  }
  return ++hit.n
}

async function count(key: string, seconds: number): Promise<number> {
  if (storeConfigured()) {
    try {
      return await countHit(key, seconds)
    } catch {
      // Store down: fall through to counting here.
    }
  }
  return countLocally(key, seconds)
}

export async function allowQuestion(ip: string): Promise<boolean> {
  // Hashed, so no visitor address is stored.
  const who = createHash('sha256').update(ip).digest('hex').slice(0, 24)
  // One visitor over their own limit must not use up everyone else's.
  if ((await count(`ask:v:${who}`, 3600)) > PER_VISITOR_HOUR) return false
  return (await count(`ask:d:${new Date().toISOString().slice(0, 10)}`, 86400)) <= ALL_VISITORS_DAY
}
