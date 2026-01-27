import { useSaleData } from '@/api/nftSale'
import useNowTime from './useNowTime'
import { getCountdown } from '@/utils/formatCountdown'

const useNftSaleState = () => {
  const { data: saleData } = useSaleData()
  const now = useNowTime()

  const currentState = saleData?.currentState || 0
  const isPreparing = currentState === 0
  const isWhitelistRound = currentState === 1
  const isPublicRound = currentState === 2
  const isClaimRound = currentState === 3
  const isDepositRound = currentState > 0 && currentState < 3
  const whitelistStart = saleData?.whitelistStart || 0
  const whitelistEnd = saleData?.whitelistEnd || 0
  const depositCountdown = getCountdown(whitelistStart - now)
  const timeToBuy = isDepositRound
    ? getCountdown(whitelistEnd - now)
    : getCountdown(whitelistEnd - whitelistStart)

  const nftsSold =
    (saleData?.publicDeposited || 0) +
    (saleData?.whitelistDeposited || 0) +
    (saleData?.presaleDeposited || 0)

  return {
    depositCountdown,
    timeToBuy,
    nftsSold,
    isPreparing,
    isWhitelistRound,
    isPublicRound,
    isClaimRound,
    isDepositRound,
    ...saleData,
  }
}

export default useNftSaleState
