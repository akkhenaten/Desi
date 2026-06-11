import { supabase } from './supabase'
import { buildingConfig } from '@/../building.config'

export type AIIntent =
  | 'draft_announcement'
  | 'summarise_thread'
  | 'classify_defect'
  | 'suggest_response'
  | 'extract_data'
  | 'generate_report'

interface AICallOptions {
  intent: AIIntent
  prompt: string
  context?: Record<string, unknown>
  /** Set true for actions that modify real-world state — requires human confirmation before acting */
  requiresApproval?: boolean
}

interface AICallResult {
  text: string
  tokensUsed: number
  callId: string
}

/**
 * All AI calls must go through this function — never call Anthropic directly from components.
 * Rate limit: buildingConfig.aiRateLimit calls/hour/building (enforced in Edge Function).
 */
export async function callAI(options: AICallOptions): Promise<AICallResult> {
  const { data, error } = await supabase.functions.invoke('ai-gateway', {
    body: {
      buildingId: buildingConfig.id,
      intent: options.intent,
      prompt: options.prompt,
      context: options.context ?? {},
      requiresApproval: options.requiresApproval ?? false,
    },
  })

  if (error) throw new Error(`AI call failed: ${error.message}`)

  return data as AICallResult
}

/** Returns whether AI is available right now (rate limit not exhausted). */
export async function checkAIAvailability(): Promise<boolean> {
  const { data } = await supabase.functions.invoke('ai-gateway', {
    body: { buildingId: buildingConfig.id, intent: 'status' },
  })
  return data?.available ?? false
}
