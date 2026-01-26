import { getWlStatus } from '@/api/nftSale'
import { useMemo } from 'react'
import { useWallet } from './useWallet'
import type { Address } from 'viem'

const useNftWhitelist = () => {
  const { address } = useWallet()

  const isWhitelisted = useMemo(() => {
    if (!address) return false
    return getWlStatus(address as Address)
  }, [address])

  return isWhitelisted
}

export default useNftWhitelist
