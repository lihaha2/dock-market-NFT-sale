import { useSaleData } from '@/api/nftSale'
import useNowTime from './useNowTime'
import { getCountdown } from '@/utils/formatCountdown'
import { useEffect } from 'react'

const useContractState = () => {
  const { data: saleData, refetch } = useSaleData()
  // console.log({ saleData })
  const now = useNowTime()

  const currentState = saleData?.currentState || 0
  const isPreparing = currentState === 0
  const isWhitelistRound = currentState === 1
  const isPublicRound = currentState === 2
  const isClaimRound = currentState === 3
  const isDepositRound = currentState > 0 && currentState < 3
  const whitelistStart = (saleData?.whitelistStart || 0) * 1000
  const whitelistEnd = (saleData?.whitelistEnd || 0) * 1000
  const publicStart = (saleData?.publicStart || 0) * 1000
  const depositCountdown = getCountdown(whitelistStart - now)
  const timeToBuy = isDepositRound ? whitelistEnd - now : whitelistEnd - whitelistStart

  const nftsSold =
    (saleData?.publicDeposited || 0) +
    (saleData?.whitelistDeposited || 0) +
    (saleData?.presaleDeposited || 0)

  const isWhitelistStarted = now >= whitelistStart
  const isWhitelistEnded = now >= whitelistEnd

  useEffect(() => {
    if (isWhitelistStarted || isWhitelistEnded) {
      refetch()
    }
  }, [isWhitelistEnded, isWhitelistStarted, refetch])

  return {
    ...saleData,
    depositCountdown,
    timeToBuy,
    nftsSold,
    isPreparing,
    isWhitelistRound,
    isPublicRound,
    isClaimRound,
    isDepositRound,
    whitelistStart,
    whitelistEnd,
    publicStart,
  }
}

export default useContractState
