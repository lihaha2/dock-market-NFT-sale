import { useWallet } from '@/hooks/useWallet'
import { getPresaleClaimStatus, getWlStatus, useNftUserData } from '@/api/nftSale'

const useUserState = () => {
  const { address } = useWallet()
  const { data: userData, isLoading, refetch } = useNftUserData()

  const presaleDeposited = getPresaleClaimStatus(address)
  const whitelistDepositAvailable = getWlStatus(address)
  const whitelistDeposited = Number(userData?.whitelistDeposited) || 0
  const publicDeposited = Number(userData?.publicDeposited) || 0
  const publicClaimed = Number(userData?.publicClaimed) || 0
  const whitelistClaimed = Number(userData?.whitelistClaimed) || 0
  const presaleClaimed = Number(userData?.presaleClaimed) || 0

  const depositedNfts = presaleDeposited + whitelistDeposited + publicDeposited
  const claimedNfts = whitelistClaimed + publicClaimed + presaleClaimed
  const avaliableNfts = depositedNfts - claimedNfts

  const isWhitelistDeposited = whitelistDepositAvailable <= whitelistDeposited
  const isPublicDepositAvailable = publicDeposited < 1 // hardcoded value

  const isPublicClaimAvaliable = publicDeposited > 0 && publicDeposited > publicClaimed
  const isWhitelistClaimAvaliable =
    whitelistDeposited > 0 && whitelistDeposited > whitelistClaimed
  const isPresaleClaimAvaliable = presaleDeposited > 0 && presaleDeposited > presaleClaimed
  const isClaimAvaliable =
    isPublicClaimAvaliable || isWhitelistClaimAvaliable || isPresaleClaimAvaliable

  return {
    presaleDeposited,
    whitelistDepositAvailable,
    publicDeposited,
    whitelistDeposited,
    publicClaimed,
    whitelistClaimed,
    presaleClaimed,
    depositedNfts,
    claimedNfts,
    avaliableNfts,
    isWhitelistDeposited,
    isPublicClaimAvaliable,
    isWhitelistClaimAvaliable,
    isPresaleClaimAvaliable,
    isClaimAvaliable,
    isPublicDepositAvailable,
    isLoading,
    refetch,
  }
}

export default useUserState
