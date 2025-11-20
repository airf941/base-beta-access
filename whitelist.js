import { supabaseAdmin } from './_supabase'

// Expected table: 'whitelist' with columns: id (uuid), address (text, primary key)
export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const { data, error } = await supabaseAdmin.from('whitelist').select('address')
      if (error) return res.status(500).json({ error: error.message })
      const addresses = (data || []).map(r => r.address.toLowerCase())
      return res.status(200).json(addresses)
    }

    if (req.method === 'POST') {
      const { address } = req.body
      if (!address) return res.status(400).json({ error: 'address required' })
      const addr = (address || '').toLowerCase()
      const { error } = await supabaseAdmin.from('whitelist').upsert({ address: addr })
      if (error) return res.status(500).json({ error: error.message })
      return res.status(200).json({ success: true, address: addr })
    }

    if (req.method === 'DELETE') {
      const { address } = req.body
      if (!address) return res.status(400).json({ error: 'address required' })
      const { error } = await supabaseAdmin.from('whitelist').delete().eq('address', address.toLowerCase())
      if (error) return res.status(500).json({ error: error.message })
      return res.status(200).json({ success: true })
    }

    res.setHeader('Allow', ['GET','POST','DELETE'])
    res.status(405).end(`Method ${req.method} Not Allowed`)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}