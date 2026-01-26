import { config, networks } from '@/blockchain/config'
import { nftSaleContract } from '@/blockchain/nftSale/contract'
import { useQuery } from '@tanstack/react-query'
import { formatEther, parseEther, type Address, type Chain } from 'viem'
import { whitelist } from '@/blockchain/nftSale/assets'
import { useReadContract, useWaitForTransactionReceipt, useWriteContract } from 'wagmi'
import { multicall } from 'wagmi/actions'
import { getTreeData } from '@/blockchain/nftSale/merkleTree'
import { useWallet } from '@/hooks/useWallet'
import useUserNftClaimState from '@/hooks/useUserNftClaimState'

export const nftContractDataQueryKey = 'nftContractData'

export const getNftContractData = async () => {
  const [_timestamps, _stats, _totalSupply, _price] = await multicall(config, {
    chainId: (networks[0] as Chain).id,
    contracts: [
      { ...nftSaleContract, functionName: 'getTimestamps' },
      { ...nftSaleContract, functionName: 'getStats' },
      { ...nftSaleContract, functionName: 'MAX_TOTAL_SUPPLY' },
      { ...nftSaleContract, functionName: 'PUBLIC_PRICE' },
    ],
  })

  const price = Number(formatEther(_price.result || 300000000000000000n))
  const totalSupply = _totalSupply.result || 1000n
  const stats = _stats.result || [0n, 0n, 0n, 0n]
  const timestamps = _timestamps.result?.map((unix) => unix * 1000) || [0, 0, 0]

  return { timestamps, stats, totalSupply, price }
}

export const getWlStatus = (address: Address) => {
  return (whitelist as string[]).includes(address.toLowerCase())
}

export const useNftContractData = () =>
  useQuery({
    queryKey: [nftContractDataQueryKey],
    queryFn: getNftContractData,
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
  const {
    writeContract,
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
  const { data: userData } = useNftUserData()

  const isLoading = isApproving || (isTxLoading && !isTxStale)
  const isError = isApprovingError || (isTxError && !isTxStale)
  const isSuccess = isApprovingSuccess && isTxSuccess && !isTxStale
  const error = txError || approvingError

  const deposit = async () => {
    if (!address) throw new Error('No Account')
    const { proof } = getTreeData({ address: address as Address })

    return writeContract({
      ...nftSaleContract,
      functionName: 'deposit',
      chainId: (networks[0] as Chain).id,
      args: proof && !userData?.whitelistDeposited ? [proof] : [[]],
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
    writeContract,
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
      args: proof ? [BigInt(publicNfts), proof] : [0n, []],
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

export const useRefund = () => {
  const { address } = useWallet()
  const { refunds } = useUserNftClaimState()
  const {
    writeContract,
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

  const refund = async () => {
    if (!address) throw new Error('No Account')
    const { proof } = getTreeData({ address: address as Address, isRefund: true })

    if (!proof) throw new Error('No proofs')

    return writeContract({
      ...nftSaleContract,
      functionName: 'refund',
      chainId: (networks[0] as Chain).id,
      args: [BigInt(refunds), proof],
    })
  }

  return {
    isLoading,
    isApproving,
    isTxLoading,
    isError,
    isSuccess,
    error,
    refund,
    resetApproving,
  }
}
