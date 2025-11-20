import '@/styles/globals.css'
import { WagmiConfig, createClient, configureChains } from 'wagmi'
import { publicProvider } from 'wagmi/providers/public'
import { mainnet } from 'viem/chains'
import { RainbowKitProvider, getDefaultWallets } from '@rainbow-me/rainbowkit'
import '@rainbow-me/rainbowkit/styles.css'

const BASE = { id: 8453, name: 'Base', network: 'base', nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 }, rpcUrls: { default: { http: ['https://developer.base.org'] } }, blockExplorers: { default: { name: 'Base Explorer', url: 'https://base.blockscout.com' } }, testnet: false }

const { chains, provider } = configureChains([BASE, mainnet], [publicProvider()])
const { connectors } = getDefaultWallets({ appName: 'Base Beta App', chains })
const wagmiClient = createClient({ autoConnect: true, connectors, provider })

export default function App({ Component, pageProps }) {
  return (
    <WagmiConfig client={wagmiClient}>
      <RainbowKitProvider chains={chains} showRecentTransactions={true}>
        <Component {...pageProps} />
      </RainbowKitProvider>
    </WagmiConfig>
  )
}
