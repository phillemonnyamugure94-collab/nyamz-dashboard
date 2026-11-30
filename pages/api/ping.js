import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://vbxueblpxpkmspubqckg.supabase.co'
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZieHVlYmxweHBrbXNwdWJxY2tnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNzMxOTIsImV4cCI6MjA5Mzg0OTE5Mn0.fzCVy2JsyMLVws4GjLl9oSKj8npSyG4Onygee5T04eY'

export default async function handler(req, res) {
  const results = {}

  // Test 1: basic fetch to Supabase
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/responses?select=count&limit=1`, {
      headers: {
        'apikey': ANON_KEY,
        'Authorization': `Bearer ${ANON_KEY}`
      }
    })
    results.responses_read = { status: r.status, ok: r.ok }
    if (!r.ok) results.responses_read.body = await r.text()
  } catch(e) {
    results.responses_read = { error: e.message }
  }

  // Test 2: enumerators table
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/enumerators?select=count&limit=1`, {
      headers: {
        'apikey': ANON_KEY,
        'Authorization': `Bearer ${ANON_KEY}`
      }
    })
    results.enumerators_read = { status: r.status, ok: r.ok }
    if (!r.ok) results.enumerators_read.body = await r.text()
  } catch(e) {
    results.enumerators_read = { error: e.message }
  }

  // Test 3: insert test (dry run — check what error we get)
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/responses`, {
      method: 'POST',
      headers: {
        'apikey': ANON_KEY,
        'Authorization': `Bearer ${ANON_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({ ward: '__ping_test__', questionnaire_no: '__ping__', enumerator_code: '__ping__' })
    })
    results.responses_insert = { status: r.status, ok: r.ok }
    results.responses_insert.body = await r.text()
  } catch(e) {
    results.responses_insert = { error: e.message }
  }

  results.service_key_set = !!process.env.SUPABASE_SERVICE_ROLE_KEY
  results.timestamp = new Date().toISOString()

  res.status(200).json(results)
}
