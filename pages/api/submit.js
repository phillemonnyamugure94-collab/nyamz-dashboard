import { createClient } from '@supabase/supabase-js'

// This API route runs server-side and uses the SERVICE ROLE key
// which bypasses Row Level Security (RLS) entirely.
// The service role key is set as a Vercel environment variable (never in client code).
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://vbxueblpxpkmspubqckg.supabase.co'
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!serviceKey) {
    // Fallback: use anon key if service key not set yet
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZieHVlYmxweHBrbXNwdWJxY2tnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNzMxOTIsImV4cCI6MjA5Mzg0OTE5Mn0.fzCVy2JsyMLVws4GjLl9oSKj8npSyG4Onygee5T04eY'
    const db = createClient(supabaseUrl, anonKey)
    const { data, error } = await db.from('responses').insert([req.body]).select()
    if (error) return res.status(400).json({ error: error.message, code: error.code })
    return res.status(200).json({ data })
  }

  // Use service role key — bypasses RLS
  const db = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  })

  const { data, error } = await db.from('responses').insert([req.body]).select()
  if (error) return res.status(400).json({ error: error.message, code: error.code })
  return res.status(200).json({ data })
}
