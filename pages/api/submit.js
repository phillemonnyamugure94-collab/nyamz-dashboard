const SUPABASE_URL = 'https://vbxueblpxpkmspubqckg.supabase.co'
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZieHVlYmxweHBrbXNwdWJxY2tnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNzMxOTIsImV4cCI6MjA5Mzg0OTE5Mn0.fzCVy2JsyMLVws4GjLl9oSKj8npSyG4Onygee5T04eY'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || ANON_KEY
  const payload = req.body

  try {
    // Use raw fetch to Supabase REST API — most reliable from server-side
    const response = await fetch(`${SUPABASE_URL}/rest/v1/responses`, {
      method: 'POST',
      headers: {
        'apikey': key,
        'Authorization': `Bearer ${key}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify(payload)
    })

    const text = await response.text()
    let data
    try { data = JSON.parse(text) } catch { data = text }

    if (!response.ok) {
      // If column error, retry without unknown columns
      if (response.status === 400 && (text.includes('column') || text.includes('42703'))) {
        const KNOWN_COLS = [
          'questionnaire_no','ward','enumerator_code','submitted_at',
          'q1_sex','q2_age','q3_education','q4_hhhead','q5_farmsize',
          'q6_experience','q7_hhsize','q9_yield','q10_pctsold','q11_market',
          'q12_planting','q13_usefunding','q14_models','q15_fundtiming',
          'q16_barrier','q18_drought','q19_hwc','q20_latedisbursement',
          'q21_repayability','q22_pricefluctuation','q23_trust','q24_govtsupport',
          'q25_cooperative','q26_extension','q27_community','q28_mobile',
          'q29_digital','q31_femchallenge','q32_cultural','q33_femproduct',
          'q34_femdecision','q35_bundled','q36_riskpool','q38_digital_trust',
          'q8_seedvariety','q9_prodmethod','q10_landprop','q14_pricefluc',
          'q19_fundstage','q30_landowner','q37_cropinsurance','q39_history',
          'q40_cooperation','q41_dwelling','q15b_input_receipt_date',
          'q15c_first_rains_date','q15d_hammer_mill','q15e_stover_use',
          'q15f_stover_income','q20b_land_tenure','q20c_land_title_credit',
          'q26b_trust2','q26c_trust3','q32b_ecocash_fees','q32c_network_down',
          'q32d_cash_liquidity','q37b_gmb_cardholder','q37c_cash_recipient',
          'q37d_income_decision','q44b_lat','q44b_lon','q44b_acc',
          'q44c_mill_verified','q44d_audit_flag'
        ]
        const safe = {}
        KNOWN_COLS.forEach(k => { if (payload[k] !== undefined) safe[k] = payload[k] })

        const r2 = await fetch(`${SUPABASE_URL}/rest/v1/responses`, {
          method: 'POST',
          headers: {
            'apikey': key,
            'Authorization': `Bearer ${key}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=representation'
          },
          body: JSON.stringify(safe)
        })
        const t2 = await r2.text()
        if (!r2.ok) {
          return res.status(r2.status).json({ error: t2, code: String(r2.status) })
        }
        return res.status(200).json({ data: JSON.parse(t2) })
      }

      return res.status(response.status).json({ error: text, code: String(response.status) })
    }

    return res.status(200).json({ data })
  } catch (err) {
    console.error('submit API error:', err)
    return res.status(500).json({ error: err.message || 'Server error' })
  }
}
