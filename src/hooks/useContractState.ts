import { useSaleData } from '@/api/nftSale'
import useNowTime from './useNowTime'

const useContractState = () => {
  const { data: saleData, refetch } = useSaleData()
  const now = useNowTime()

  const whitelistStart = (saleData?.whitelistStart || 0) * 1000
  const whitelistEnd = (saleData?.whitelistEnd || 0) * 1000
  const publicStart = (saleData?.publicStart || 0) * 1000

  const getCurrentState = (nowTimestamp: number) => {
    if (whitelistStart === 0) return 0
    if (saleData?.currentState === 3) return 3
    if (nowTimestamp <= whitelistStart) return 0
    if (nowTimestamp <= whitelistEnd) return 1
    if (nowTimestamp >= publicStart) return 2
    return 0
  }

  const currentState = getCurrentState(now)

  const isPreparing = currentState === 0
  const isWhitelistRound = currentState === 1
  const isPublicRound = currentState === 2
  const isClaimRound = currentState === 3
  const isDepositRound = currentState > 0 && currentState < 3

  const publicStartCountdown = publicStart - now
  const timeToBuy = isDepositRound ? publicStartCountdown : whitelistStart - now

  const nftsSold =
    (saleData?.publicDeposited || 0) +
    (saleData?.whitelistDeposited || 0) +
    (saleData?.presaleDeposited || 0)

  const price = (isWhitelistRound ? saleData?.whitelistPrice : saleData?.publicPrice) || 0n

  return {
    ...saleData,
    timeToBuy,
    publicStartCountdown,
    nftsSold,
    isPreparing,
    isWhitelistRound,
    isPublicRound,
    isClaimRound,
    isDepositRound,
    whitelistStart,
    whitelistEnd,
    publicStart,
    price,
    currentState,
    refetch,
  }
}

export default useContractState
