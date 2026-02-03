'use client'
import { config, networks } from '@/blockchain/config'
import { nftSaleContract } from '@/blockchain/nftSale/contract'
import { useQuery } from '@tanstack/react-query'
import { type Address, type Chain } from 'viem'
import { presaleClaim, whitelist } from '@/blockchain/nftSale/assets'
import { useReadContract } from 'wagmi'
import { waitForTransactionReceipt, writeContract } from 'wagmi/actions'
import { getTreeData } from '@/blockchain/nftSale/merkleTree'
import { useWallet } from '@/hooks/useWallet'
import useUserState from '@/hooks/useUserState'
import toast from '@/utils/toast'
import { useState } from 'react'
import { getSaleData, nftContractDataQueryKey } from './fetchers'
import { IS_TESTNET } from '@/config'

export const getPresaleClaimStatus = (address: string | undefined) => {
  if (!address) return 0
  return Number(presaleClaim[address.toLowerCase()] || 0)
}

export const getWlStatus = (address: string | undefined) => {
  if (!address) return 0
  return Number(whitelist[address.toLowerCase()] || 0)
}

export const useSaleData = () =>
  useQuery({
    queryKey: [nftContractDataQueryKey],
    queryFn: getSaleData,
    refetchInterval: 10_000,
    staleTime: 10_000,
  })

export const useNftUserData = () => {
  const { address } = useWallet()
  return useReadContract({
    ...nftSaleContract,
    functionName: 'getUserData',
    chainId: (networks[0] as Chain).id,
    args: [address as Address],
    query: {
      enabled: !!address,
    },
  })
}

export const useClaim = () => {
  const { address } = useWallet()
  const { presaleDeposited, refetch: refetchUserState } = useUserState()
  const { refetch: refetchSaleData } = useSaleData()
  const [isApproving, setIsApproving] = useState(false)
  const [isTxLoading, setIsTxLoading] = useState(false)

  const isLoading = isApproving || isTxLoading

  const claim = async () => {
    try {
      if (!address) throw new Error('No Account')
      const { proof } = getTreeData({ address: address as Address, isClaim: true })

      setIsApproving(true)
      const hash = await writeContract(config, {
        ...nftSaleContract,
        functionName: 'claim',
        chainId: (networks[0] as Chain).id,
        args: proof
          ? [presaleDeposited, proof, address as Address]
          : [0, [], address as Address],
      })
      setIsApproving(false)
      setIsTxLoading(true)
      IS_TESTNET && new Promise((resolve) => setTimeout(resolve, 2000))
      const receipt = await waitForTransactionReceipt(config, { hash })
      await refetchSaleData()
      await refetchUserState()
      setIsTxLoading(false)
      toast(
        'success',
        'Claim Successful',
        'Your Dock Prime Membership NFT is now in your wallet.'
      )
      return receipt
    } catch (error) {
      console.error(error)
      toast('error', 'Claim Failed', 'Please try again later.')
    } finally {
      setIsApproving(false)
      setIsTxLoading(false)
    }
  }

  return {
    isLoading,
    isApproving,
    isTxLoading,
    claim,
  }
}
