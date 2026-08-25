import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export async function submitEnquiry(enquiry) {
  if (!supabase) return { data: null, error: new Error('Supabase is not configured') }
  return supabase.from('enquiries').insert(enquiry).select().single()
}
