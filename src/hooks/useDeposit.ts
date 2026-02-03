import { useState } from 'react'
import useUserState from './useUserState'
import { useWallet } from './useWallet'
import { type Address, type Chain } from 'viem'
import { getTreeData } from '@/blockchain/nftSale/merkleTree'
import { getWlStatus } from '@/api/nftSale'
import { waitForTransactionReceipt, writeContract } from 'wagmi/actions'
import { nftSaleContract } from '@/blockchain/nftSale/contract'
import { config, networks } from '@/blockchain/config'
import toast from '@/utils/toast'
import useContractState from './useContractState'
import { IS_TESTNET } from '@/config'

export const useDeposit = () => {
  const { address } = useWallet()
  const {
    currentState,
    whitelistPrice,
    publicPrice,
    refetch: refetchSaleData,
  } = useContractState()
  const { refetch: refetchUserState } = useUserState()
  const [isTxLoading, setIsTxLoading] = useState(false)
  const [isApproving, setIsApproving] = useState(false)

  const isLoading = isApproving || isTxLoading

  const deposit = async () => {
    try {
      if (!address) throw new Error('No Account')
      const { proof } = getTreeData({ address: address as Address })

      const wlNfts = getWlStatus(address as Address)
      const isWhitelistActive = currentState === 1

      if (isWhitelistActive && (!wlNfts || !proof)) throw new Error('Not whitelisted')

      const price = (isWhitelistActive ? whitelistPrice : publicPrice) || 0n
      const value = isWhitelistActive ? price * BigInt(wlNfts) : price
      console.log('[wlNfts, proof]', [wlNfts, proof, address])

      setIsApproving(true)
      const hash = await writeContract(config, {
        ...nftSaleContract,
        functionName: 'deposit',
        chainId: (networks[0] as Chain).id,
        args: proof && isWhitelistActive && wlNfts ? [wlNfts, proof] : [0, []],
        value,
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
        'Deposit Successful',
        'You’ve Reserved Dock Prime Membership. Claim after Sale Ends.'
      )
      return receipt
    } catch (error) {
      console.error(error)
      toast('error', 'Deposit Failed', 'Please try again later.')
    } finally {
      setIsApproving(false)
      setIsTxLoading(false)
    }
  }

  return {
    isLoading,
    isApproving,
    isTxLoading,
    deposit,
  }
}
