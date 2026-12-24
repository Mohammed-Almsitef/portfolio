import 'server-only'

/** The assistant appears only on deployments that have an API key. */
export const assistantEnabled = () => Boolean(process.env.ANTHROPIC_API_KEY)

/** Questions one visitor may ask per hour, and all visitors together per day. */
export const PER_VISITOR_HOUR = 15
export const ALL_VISITORS_DAY = 100

/** Longest question, and how much of the conversation is sent back each time. */
export const MAX_QUESTION = 500
export const MAX_ANSWER = 3000
export const MAX_TURNS = 11
