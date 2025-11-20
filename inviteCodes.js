import { supabaseAdmin } from './_supabase'

// Expected table: 'invite_codes' with columns: code (text primary key), used_by (text nullable), created_at (timestamp)
export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const { data, error } = await supabaseAdmin.from('invite_codes').select('code')
      if (error) return res.status(500).json({ error: error.message })
      const codes = (data || []).map(r => r.code)
      return res.status(200).json(codes)
    }

    if (req.method === 'POST') {
      const { code, used_by } = req.body
      if (!code) return res.status(400).json({ error: 'code required' })
      const payload = { code }
      if (used_by) payload.used_by = used_by
      const { error } = await supabaseAdmin.from('invite_codes').upsert(payload)
      if (error) return res.status(500).json({ error: error.message })
      return res.status(200).json({ success: true, code })
    }

    if (req.method === 'DELETE') {
      const { code } = req.body
      if (!code) return res.status(400).json({ error: 'code required' })
      const { error } = await supabaseAdmin.from('invite_codes').delete().eq('code', code)
      if (error) return res.status(500).json({ error: error.message })
      return res.status(200).json({ success: true })
    }

    res.setHeader('Allow', ['GET','POST','DELETE'])
    res.status(405).end(`Method ${req.method} Not Allowed`)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}