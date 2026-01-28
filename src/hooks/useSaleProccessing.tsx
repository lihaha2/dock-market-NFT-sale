import { CONTENT_CARD_VARIANTS } from '@/components/NFTSale/MainContent/ContentBody/const'
import { formatCountdown } from '@/utils/formatCountdown'
import useUserState from './useUserState'
import useContractState from './useContractState'
import { useWallet } from './useWallet'

const useSaleProccessing = () => {
  const { isConnected } = useWallet()
  const { currentState = 0, timeToBuy, price, isWhitelistRound } = useContractState()
  const {
    whitelistDepositAvailable,
    isWhitelistDeposited,
    presaleDeposited,
    depositedNfts,
    claimedNfts,
    isClaimAvaliable,
    isPublicDepositAvailable,
  } = useUserState()

  const prepareStage = !isConnected
    ? 'login'
    : presaleDeposited
      ? 'presaleSuccess'
      : whitelistDepositAvailable
        ? 'success'
        : 'ban'

  const whitelistStage = !isConnected
    ? 'login'
    : whitelistDepositAvailable
      ? 'default'
      : presaleDeposited
        ? 'presaleSuccess'
        : 'ban'

  const publicStage = !isConnected
    ? 'login'
    : isPublicDepositAvailable
      ? 'default'
      : depositedNfts > 1
        ? 'success2'
        : 'success'

  const claimStage = !isConnected
    ? 'login'
    : depositedNfts === 0
      ? 'ban'
      : isClaimAvaliable
        ? 'claimable'
        : 'claimed'

  const stages = [prepareStage, whitelistStage, publicStage, claimStage]
  const stage = stages[currentState]
  const stageData = CONTENT_CARD_VARIANTS[currentState][stage]

  const isTimerDescription =
    stageData?.description && stageData.description.includes('[timer]')
  const isNftDescription = stageData?.description && stageData.description.includes('[nft]')

  const descriptionWithTimer = stageData.description?.replace(
    '[timer]',
    formatCountdown(timeToBuy)
  )
  const descriptionWithNft = stageData.description?.replace(
    '[nft]',
    isClaimAvaliable ? depositedNfts.toString() : claimedNfts.toString()
  )

  const description = isTimerDescription
    ? descriptionWithTimer
    : isNftDescription
      ? descriptionWithNft
      : stageData.description
  return { ...stageData, stage, description, price, isWhitelistDeposited, isWhitelistRound }
}

export default useSaleProccessing
