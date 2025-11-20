import React, { useEffect, useState } from 'react'
import { useAccount, useNetwork, useSwitchNetwork } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'

export default function BetaAccess({ whitelist, inviteCodes, onGrant }) {
  const { address } = useAccount()
  const { chain } = useNetwork()
  const { switchNetwork } = useSwitchNetwork()
  const [code, setCode] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (!address) return
    const addr = address.toLowerCase()
    if (whitelist.includes(addr)) setStatus('whitelisted')
    else setStatus('not-whitelisted')
  }, [address, whitelist])

  function tryInvite() {
    if (!code) return setStatus('enter-code')
    const found = inviteCodes.includes(code.trim())
    if (found) {
      onGrant(address)
      setStatus('granted')
    } else setStatus('invalid')
  }

  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <div className="mb-4"><ConnectButton /></div>

      {address && chain?.id !== 8453 && (
        <div className="mb-4 p-3 border rounded">
          <p>Detected network: {chain?.name || 'Unknown'}. Please switch to Base.</p>
          {switchNetwork && <button onClick={() => switchNetwork(8453)} className="mt-2 px-3 py-1 rounded bg-gray-200">Switch to Base</button>}
        </div>
      )}

      {address && chain?.id === 8453 && (
        <div>
          <p className="mb-2">Connected: {address}</p>
          {status === 'whitelisted' && <div className="p-3 bg-green-50 rounded">Access granted — welcome to the Beta!</div>}
          {status === 'not-whitelisted' && (
            <div>
              <p>You are not on the whitelist. Enter invite code to request access:</p>
              <input value={code} onChange={e => setCode(e.target.value)} placeholder="Invite code" className="border p-2 rounded w-full mt-2" />
              <button onClick={tryInvite} className="mt-2 px-3 py-1 rounded bg-blue-600 text-white">Submit</button>
              {status === 'invalid' && <p className="text-red-500 mt-2">Invalid code.</p>}
              {status === 'granted' && <p className="text-green-600 mt-2">Code accepted — access granted. Please refresh to see whitelist update.</p>}
            </div>
          )}
        </div>
      )}

      {!address && <div className="text-sm text-gray-600">Connect wallet to check beta access.</div>}
    </div>
  )
}
