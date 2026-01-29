import { useSaleData } from '@/api/nftSale'
import useNowTime from './useNowTime'

const useContractState = () => {
  const { data: saleData, refetch } = useSaleData()
  console.log('saleData', saleData)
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
  const timeToBuy = isDepositRound ? whitelistEnd - now : whitelistStart - now

  const nftsSold =
    (saleData?.publicDeposited || 0) +
    (saleData?.whitelistDeposited || 0) +
    (saleData?.presaleDeposited || 0)

  const price = (isWhitelistRound ? saleData?.whitelistPrice : saleData?.publicPrice) || 0n

  // const isPublicActive = now >= publicStart && now <= publicEnd
  // const isClaimActive = now >= claimStart && now <= claimEnd
  // const isDepositActive = now >= depositStart && now <= depositEnd

  return {
    ...saleData,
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
    price,
    refetch,
  }
}

export default useContractState
