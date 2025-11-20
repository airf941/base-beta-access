import { useState, useEffect } from 'react'

export default function Admin() {
  const [whitelist, setWhitelist] = useState([])
  const [newAddr, setNewAddr] = useState('')

  useEffect(() => {
    async function load() {
      const w = await fetch('/api/whitelist').then(r => r.json()).catch(() => [])
      setWhitelist(w || [])
    }
    load()
  }, [])

  async function addAddr() {
    const a = newAddr.trim().toLowerCase()
    if (!a) return
    await fetch('/api/whitelist', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ address: a }) })
    setWhitelist(prev => Array.from(new Set([...prev, a])))
    setNewAddr('')
    alert('Added and persisted to Supabase (if configured).')
  }

  async function removeAddr(a) {
    await fetch('/api/whitelist', { method: 'DELETE', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ address: a }) })
    setWhitelist(prev => prev.filter(x => x !== a))
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">Admin - Whitelist (Supabase)</h2>
        <div className="mb-4">
          <input value={newAddr} onChange={e => setNewAddr(e.target.value)} placeholder="0x..." className="border p-2 rounded w-full" />
          <button onClick={addAddr} className="mt-2 px-3 py-1 rounded bg-blue-600 text-white">Add</button>
        </div>
        <ul>
          {whitelist.map(a => (
            <li key={a} className="flex justify-between items-center border-b py-2">
              <span className="font-mono text-sm">{a}</span>
              <button onClick={() => removeAddr(a)} className="text-red-500">Remove</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}