'use client'

import { type State, WagmiProvider } from 'wagmi'
import { QueryClientProvider } from '@tanstack/react-query'

import { config } from '@/blockchain/config'
import { getQueryClient } from '@/utils/queryClient'

const Providers = ({
  children,
  initialState,
}: {
  children: React.ReactNode
  initialState: State | undefined
}) => {
  const queryClient = getQueryClient()

  return (
    <WagmiProvider config={config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>
          {children}
      </QueryClientProvider>
    </WagmiProvider>
  )
}
export default Providers
