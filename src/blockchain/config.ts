import { cookieStorage, createStorage, http } from '@wagmi/core'
import { createAppKit } from '@reown/appkit'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { mainnet, sepolia, type AppKitNetwork } from '@reown/appkit/networks'
import { IS_TESTNET } from '@/config'

const projectId = process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID!

export const networks: [AppKitNetwork, ...AppKitNetwork[]] = IS_TESTNET ? [sepolia] : [mainnet]

const metadata = {
  name: 'Dock Prime Membership',
  description:
    'An exclusive collection of 500 NFTs providing priority access to the Dock Index Fund and the future of decentralized markets.',
  url: 'https://prime.dock.markets',
  icons: ['https://prime.dock.markets'],
}

//Set up the Wagmi Adapter (Config)
export const wagmiAdapter = new WagmiAdapter({
  storage: createStorage({
    storage: cookieStorage,
  }),
  ssr: true,
  projectId,
  networks,
  transports:
    process.env.NODE_ENV === 'production'
      ? {
          1: http(
            'https://icy-billowing-film.quiknode.pro/c423e191b0323767f599503efd22f56192f063a2'
          ),
        }
      : undefined,
})

export const config = wagmiAdapter.wagmiConfig

// Create the modal
export const modal = createAppKit({
  adapters: [wagmiAdapter],
  projectId,
  networks,
  metadata: metadata,
  allowUnsupportedChain: true,
  features: {
    analytics: true, // Optional - defaults to your Cloud configuration
    socials: false,
    email: false,
  },
})
