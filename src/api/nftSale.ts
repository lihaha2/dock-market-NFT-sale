import { config, networks } from '@/blockchain/config'
import { nftSaleContract } from '@/blockchain/nftSale/contract'
import { useQuery } from '@tanstack/react-query'
import { parseEther, type Address, type Chain } from 'viem'
import { whitelist } from '@/blockchain/nftSale/assets'
import { useReadContract, useWaitForTransactionReceipt, useWriteContract } from 'wagmi'
import { readContract } from 'wagmi/actions'
import { getTreeData } from '@/blockchain/nftSale/merkleTree'
import { useWallet } from '@/hooks/useWallet'
import useUserNftClaimState from '@/hooks/useUserNftClaimState'

export const nftContractDataQueryKey = 'nftContractData'

export const getSaleData = async () => {
  const data = await readContract(config, {
    ...nftSaleContract,
    chainId: (networks[0] as Chain).id,
    functionName: 'getSaleData',
  })

  return data
}

export const getWlStatus = (address: Address) => {
  return Number(whitelist[address.toLowerCase() as Address])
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

export const useDeposit = ({ value }: { value: string }) => {
  const { address } = useWallet()
  const { data: saleData } = useSaleData()
  const {
    mutateAsync: writeContract,
    isPending: isApproving,
    error: approvingError,
    isError: isApprovingError,
    isSuccess: isApprovingSuccess,
    data: hash,
    reset: resetApproving,
  } = useWriteContract()

  const {
    isLoading: isTxLoading,
    isError: isTxError,
    error: txError,
    isSuccess: isTxSuccess,
    isStale: isTxStale,
  } = useWaitForTransactionReceipt({ hash, query: { enabled: !!hash, staleTime: 1_000 } })

  const isLoading = isApproving || (isTxLoading && !isTxStale)
  const isError = isApprovingError || (isTxError && !isTxStale)
  const isSuccess = isApprovingSuccess && isTxSuccess && !isTxStale
  const error = txError || approvingError
  const isWhitelistActive = saleData?.currentState === 1

  const deposit = async () => {
    if (!address) throw new Error('No Account')
    const { proof } = getTreeData({ address: address as Address })

    const wlNfts = getWlStatus(address as Address)

    if (isWhitelistActive && !wlNfts) throw new Error('Not whitelisted')

    return writeContract({
      ...nftSaleContract,
      functionName: 'deposit',
      chainId: (networks[0] as Chain).id,
      args: proof && isWhitelistActive && wlNfts ? [wlNfts, proof] : [0, []],
      value: parseEther(value),
    })
  }

  return {
    isLoading,
    isApproving,
    isTxLoading,
    isError,
    isSuccess,
    error,
    deposit,
    resetApproving,
  }
}

export const useClaim = () => {
  const { address } = useWallet()
  const { publicNfts } = useUserNftClaimState()
  const {
    mutateAsync: writeContract,
    isPending: isApproving,
    error: approvingError,
    isError: isApprovingError,
    isSuccess: isApprovingSuccess,
    data: hash,
    reset: resetApproving,
  } = useWriteContract()

  const {
    isLoading: isTxLoading,
    isError: isTxError,
    error: txError,
    isSuccess: isTxSuccess,
    isStale: isTxStale,
  } = useWaitForTransactionReceipt({ hash, query: { enabled: !!hash, staleTime: 1_000 } })

  const isLoading = isApproving || (isTxLoading && !isTxStale)
  const isError = isApprovingError || isTxError
  const isSuccess = isApprovingSuccess && isTxSuccess && !isTxStale
  const error = txError || approvingError

  const claim = async () => {
    if (!address) throw new Error('No Account')
    const { proof } = getTreeData({ address: address as Address, isClaim: true })

    return writeContract({
      ...nftSaleContract,
      functionName: 'claim',
      chainId: (networks[0] as Chain).id,
      args: proof ? [publicNfts, proof, address as Address] : [0, [], address as Address],
    })
  }

  return {
    isLoading,
    isApproving,
    isTxLoading,
    isError,
    isSuccess,
    error,
    claim,
    resetApproving,
  }
}
