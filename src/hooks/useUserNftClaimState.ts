import { publicClaim } from '@/blockchain/nftSale/assets'
import { useWallet } from '@/hooks/useWallet'
import { useNftUserData } from '@/api/nftSale'
import type { Address } from 'viem'

const useUserNftClaimState = () => {
  const { address } = useWallet()
  const { data: userData, isLoading, refetch } = useNftUserData()
  const publicDeposited = Number(userData?.publicDeposited) || 0
  const publicClaimed = Number(userData?.publicClaimed) || 0
  const whitelistClaimed = Number(userData?.whitelistClaimed) || 0

  const whitelistNfts = Number(userData?.whitelistDeposited) || 0
  const publicNfts =
    Number(
      (publicClaim as Record<Address, string>)[(address?.toLowerCase() as Address) || '0x0']
    ) || 0
  const allNfts = Number(whitelistNfts) + publicNfts
  const avaliableNfts =
    Number(whitelistNfts) + publicNfts - Number(whitelistClaimed + publicClaimed)

  const isPublicClaimAvaliable = publicNfts && publicClaimed === 0
  const isWhitelistClaimAvaliable = whitelistNfts > 0 && whitelistClaimed === 0
  const isClaimAvaliable = isPublicClaimAvaliable || isWhitelistClaimAvaliable

  const isParticipatedToClaim = !!publicNfts || whitelistNfts > 0n

  return {
    publicDeposited,
    publicClaimed,
    whitelistClaimed,
    whitelistNfts,
    publicNfts,
    avaliableNfts,
    allNfts,
    isPublicClaimAvaliable,
    isWhitelistClaimAvaliable,
    isClaimAvaliable,
    isParticipatedToClaim,
    isLoading,
    refetch,
  }
}

export default useUserNftClaimState
