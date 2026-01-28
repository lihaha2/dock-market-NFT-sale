import { config, networks } from '@/blockchain/config'
import { nftSaleContract } from '@/blockchain/nftSale/contract'
import { useQuery } from '@tanstack/react-query'
import { type Address, type Chain } from 'viem'
import { presaleClaim, whitelist } from '@/blockchain/nftSale/assets'
import { useReadContract, useWaitForTransactionReceipt, useWriteContract } from 'wagmi'
import { readContract, waitForTransactionReceipt } from 'wagmi/actions'
import { getTreeData } from '@/blockchain/nftSale/merkleTree'
import { useWallet } from '@/hooks/useWallet'
import useUserState from '@/hooks/useUserState'
import toast from '@/utils/toast'

export const nftContractDataQueryKey = 'nftContractData'

export const getSaleData = async () => {
  const data = await readContract(config, {
    ...nftSaleContract,
    chainId: (networks[0] as Chain).id,
    functionName: 'getSaleData',
  })

  return data
}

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
    refetchInterval: 30_000,
    staleTime: 30_000,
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

export const useDeposit = () => {
  const { address } = useWallet()
  const { data: saleData, refetch: refetchSaleData } = useSaleData()
  const { refetch: refetchUserState } = useUserState()

  const {
    mutateAsync: writeContract,
    isPending: isApproving,
    error: approvingError,
    isError: isApprovingError,
    isSuccess: isApprovingSuccess,
    data: hash,
  } = useWriteContract()

  const {
    isLoading: isTxLoading,
    isError: isTxError,
    error: txError,
    isSuccess: isTxSuccess,
  } = useWaitForTransactionReceipt({ hash, query: { enabled: !!hash } })

  const isLoading = isApproving || isTxLoading
  const isError = isApprovingError || isTxError
  const isSuccess = isApprovingSuccess && isTxSuccess
  const error = txError || approvingError

  const deposit = async () => {
    if (!address) throw new Error('No Account')
    const { proof } = getTreeData({ address: address as Address })

    const wlNfts = getWlStatus(address as Address)
    const isWhitelistActive = saleData?.currentState === 1

    if (isWhitelistActive && (!wlNfts || !proof)) throw new Error('Not whitelisted')

    const price = (isWhitelistActive ? saleData?.whitelistPrice : saleData?.publicPrice) || 0n
    const value = isWhitelistActive ? price * BigInt(wlNfts) : price

    try {
      const hash = await writeContract({
        ...nftSaleContract,
        functionName: 'deposit',
        chainId: (networks[0] as Chain).id,
        args: proof && isWhitelistActive && wlNfts ? [wlNfts, proof] : [0, []],
        value,
      })

      const receipt = await waitForTransactionReceipt(config, { hash })
      await refetchSaleData()
      await refetchUserState()
      toast(
        'success',
        'Deposit Successful',
        'You’ve Reserved Dock Prime Membership. Claim after Sale Ends.'
      )
      return receipt
    } catch {
      toast('error', 'Deposit Failed', 'Please try again later.')
    }
  }

  return {
    isLoading,
    isApproving,
    isTxLoading,
    isError,
    isSuccess,
    error,
    deposit,
  }
}

export const useClaim = () => {
  const { address } = useWallet()
  const { presaleDeposited, refetch: refetchUserState } = useUserState()
  const { refetch: refetchSaleData } = useSaleData()
  const {
    mutateAsync: writeContract,
    isPending: isApproving,
    error: approvingError,
    isError: isApprovingError,
    isSuccess: isApprovingSuccess,
    data: hash,
  } = useWriteContract()

  const {
    isLoading: isTxLoading,
    isError: isTxError,
    error: txError,
    isSuccess: isTxSuccess,
  } = useWaitForTransactionReceipt({ hash, query: { enabled: !!hash } })

  const isLoading = isApproving || isTxLoading
  const isError = isApprovingError || isTxError
  const isSuccess = isApprovingSuccess && isTxSuccess
  const error = txError || approvingError

  const claim = async () => {
    if (!address) throw new Error('No Account')
    const { proof } = getTreeData({ address: address as Address, isClaim: true })

    try {
      const hash = await writeContract({
        ...nftSaleContract,
        functionName: 'claim',
        chainId: (networks[0] as Chain).id,
        args: proof
          ? [presaleDeposited, proof, address as Address]
          : [0, [], address as Address],
      })

      const receipt = await waitForTransactionReceipt(config, { hash })
      await refetchSaleData()
      await refetchUserState()
      toast(
        'success',
        'Claim Successful',
        'Your Dock Prime Membership NFT is now in your wallet.'
      )
      return receipt
    } catch {
      toast('error', 'Claim Failed', 'Please try again later.')
    }
  }

  return {
    isLoading,
    isApproving,
    isTxLoading,
    isError,
    isSuccess,
    error,
    claim,
  }
}
