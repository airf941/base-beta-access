import Head from 'next/head'
import BetaAccess from '../components/BetaAccess'
import { useState, useEffect } from 'react'

export default function Home() {
  const [whitelist, setWhitelist] = useState([])
  const [inviteCodes, setInviteCodes] = useState([])

  useEffect(() => {
    async function load() {
      const w = await fetch('/api/whitelist').then(r => r.json()).catch(() => [])
      const c = await fetch('/api/inviteCodes').then(r => r.json()).catch(() => [])
      setWhitelist(w)
      setInviteCodes(c)
    }
    load()
  }, [])

  async function grantTo(addr) {
    const a = (addr || '').toLowerCase()
    if (!a) return
    await fetch('/api/whitelist', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ address: a }) })
    setWhitelist(prev => Array.from(new Set([...prev, a])))
    alert('Granted and persisted to Supabase (if configured).')
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Head>
        <title>Base Beta Access</title>
      </Head>
      <div className="max-w-2xl mx-auto">
        <header className="flex items-center gap-4 mb-6">
          <img src="/logo.png" alt="logo" className="w-16 h-16 rounded" />
          <div>
            <h1 className="text-2xl font-bold">Base Beta Access</h1>
            <p className="text-sm text-gray-600">Connect your wallet and check if you're whitelisted for the beta.</p>
          </div>
        </header>

        <BetaAccess whitelist={whitelist} inviteCodes={inviteCodes} onGrant={grantTo} />

        <footer className="mt-6 text-sm text-gray-500">Admin: go to /admin to manage whitelist. To enable persistence, configure SUPABASE_URL and SUPABASE_SERVICE_ROLE in environment variables.</footer>
      </div>
    </div>
  )
}