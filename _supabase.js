// Server-side Supabase helper for Next.js API routes.
// Requires environment variables: SUPABASE_URL and SUPABASE_SERVICE_ROLE
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL
const supabaseServiceRole = process.env.SUPABASE_SERVICE_ROLE

if (!supabaseUrl || !supabaseServiceRole) {
  console.warn('Supabase environment variables not set. API routes will fail until configured.')
}

export const supabaseAdmin = createClient(supabaseUrl || '', supabaseServiceRole || '')