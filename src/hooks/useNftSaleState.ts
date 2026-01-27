import { useSaleData } from '@/api/nftSale'
import useNowTime from './useNowTime'
import { useMemo } from 'react'
import { getCountdown } from '@/utils/formatCountdown'

const useNftSaleState = () => {
  const { data: saleData } = useSaleData()
  const now = useNowTime()

  const { isDepositStarted, isDepositEnded, depositCountdown, timeToBuy } = useMemo(() => {
    const currentState = saleData?.currentState || 0
    const whitelistStart = saleData?.whitelistStart || 0
    const whitelistEnd = saleData?.whitelistEnd || 0
    if (!currentState)
      return { isDepositStarted: false, isDepositEnded: false, depositCountdown: undefined }

    const isDepositStarted = currentState > 0

    const isDepositEnded = isDepositStarted && currentState > 2
    const depositCountdown = getCountdown(whitelistStart - now)
    const timeToBuy = isDepositStarted
      ? getCountdown(whitelistEnd - now)
      : getCountdown(whitelistEnd - whitelistStart)

    return {
      isDepositStarted,
      isDepositEnded,
      depositCountdown,
      timeToBuy,
    }
  }, [now, saleData])

  const isClaimStarted = useMemo(() => {
    const currentState = saleData?.currentState || 0

    return currentState > 2
  }, [saleData])

  return {
    isDepositStarted,
    isDepositEnded,
    depositCountdown,
    timeToBuy,
    isClaimStarted,
  }
}

export default useNftSaleState
