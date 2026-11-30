import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vbxueblpxpkmspubqckg.supabase.co'
const anonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZieHVlYmxweHBrbXNwdWJxY2tnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNzMxOTIsImV4cCI6MjA5Mzg0OTE5Mn0.fzCVy2JsyMLVws4GjLl9oSKj8npSyG4Onygee5T04eY'

function getDb() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || anonKey
  return createClient(supabaseUrl, key, {
    auth: { autoRefreshToken: false, persistSession: false }
  })
}

export default async function handler(req, res) {
  const db = getDb()

  if (req.method === 'GET') {
    const table = req.query.table

    // Fetch responses table if requested
    if (table === 'responses') {
      const { data, error } = await db.from('responses').select('*').order('submitted_at', { ascending: false })
      if (error) return res.status(400).json({ error: error.message })
      return res.status(200).json({ data: data || [] })
    }

    // Fetch enumerators — try enumerators table first, fall back to users
    let { data, error } = await db.from('enumerators').select('*').order('name', { ascending: true })
    if (error && (error.code === '42P01' || error.message.includes('relation') || error.message.includes('does not exist'))) {
      // Table doesn't exist, try users table
      const r2 = await db.from('users').select('*').eq('role', 'enumerator')
      data = r2.data; error = r2.error
    }
    if (error) return res.status(400).json({ error: error.message })
    return res.status(200).json({ data: data || [] })
  }

  if (req.method === 'POST') {
    const { data, error } = await db.from('enumerators').insert([req.body]).select()
    if (error) return res.status(400).json({ error: error.message, code: error.code })
    return res.status(200).json({ data })
  }

  return res.status(405).json({ error: 'Method not allowed' })
}
