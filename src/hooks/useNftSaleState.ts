import { useNftContractData } from '@/api/nftSale'
import useNowTime from './useNowTime'
import { useMemo } from 'react'
import { getCountdown } from '@/utils/formatCountdown'

const useNftSaleState = () => {
  const { data } = useNftContractData()
  const now = useNowTime()
  const [depositStart, depositEnd, claimStart] = data?.timestamps || [0, 0, 0]
  const { isDepositStarted, isDepositEnded, depositCountdown, timeToBuy } = useMemo(() => {
    if (!depositStart)
      return { isDepositStarted: false, isDepositEnded: false, depositCountdown: undefined }

    const isDepositStarted = now > depositStart

    const isDepositEnded = now > depositEnd
    const depositCountdown = getCountdown(depositStart - now)
    const timeToBuy = isDepositStarted
      ? getCountdown(depositEnd - now)
      : getCountdown(depositEnd - depositStart)

    return {
      isDepositStarted,
      isDepositEnded,
      depositCountdown,
      timeToBuy,
    }
  }, [depositEnd, depositStart, now])

  const { isClaimStarted, claimCountdown } = useMemo(() => {
    if (!claimStart || claimStart === 4000000000000)
      return { isClaimStarted: false, claimCountdown: undefined }

    const isClaimStarted = now > claimStart && isDepositEnded
    const claimCountdown = getCountdown(claimStart - now)

    return {
      isClaimStarted,
      claimCountdown,
    }
  }, [claimStart, isDepositEnded, now])

  return {
    isDepositStarted,
    isDepositEnded,
    depositCountdown,
    timeToBuy,
    isClaimStarted,
    claimCountdown,
    claimStart,
  }
}

export default useNftSaleState
