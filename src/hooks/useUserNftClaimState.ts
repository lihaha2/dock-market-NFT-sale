import { publicClaim, refunds as refundsByAddress } from '@/blockchain/nftSale/assets'
import { useWallet } from '@/hooks/useWallet'
import { useNftUserData } from '@/api/nftSale'
import type { Address } from 'viem'

const useUserNftClaimState = () => {
  const { address } = useWallet()
  const { data: userData, isLoading } = useNftUserData()
  const publicDeposited = userData?.publicDeposited || 0n
  const publicClaimed = userData?.publicClaimed || 0n
  const whitelistClaimed = userData?.whitelistClaimed || 0n

  const whitelistNfts = userData?.whitelistDeposited || 0n
  const publicNfts =
    Number(
      (publicClaim as Record<Address, string>)[(address?.toLowerCase() as Address) || '0x0']
    ) || 0
  const allNfts = Number(whitelistNfts) + publicNfts
  const avaliableNfts =
    Number(whitelistNfts) + publicNfts - Number(whitelistClaimed + publicClaimed)

  const refunds =
    Number(
      (refundsByAddress as Record<Address, string>)[
        (address?.toLowerCase() as Address) || '0x0'
      ]
    ) || 0

  const isPublicClaimAvaliable = publicNfts && publicClaimed === 0n
  const isWhitelistClaimAvaliable = whitelistNfts > 0n && whitelistClaimed === 0n
  const isClaimAvaliable = isPublicClaimAvaliable || isWhitelistClaimAvaliable

  const isRefundAvaliable = !!refunds
  const isRefunded =
    (publicClaimed > 0
      ? publicDeposited - publicClaimed === 0n
      : Number(publicDeposited) - publicNfts === 0) && isRefundAvaliable

  const isParticipatedToClaim = !!publicNfts || whitelistNfts > 0n
  const isParticipated = isParticipatedToClaim || isRefundAvaliable

  return {
    publicDeposited,
    publicClaimed,
    whitelistClaimed,
    whitelistNfts,
    publicNfts,
    avaliableNfts,
    allNfts,
    refunds,
    isPublicClaimAvaliable,
    isWhitelistClaimAvaliable,
    isClaimAvaliable,
    isRefunded,
    isRefundAvaliable,
    isParticipatedToClaim,
    isParticipated,
    isLoading,
  }
}

export default useUserNftClaimState
