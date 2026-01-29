import { CONTENT_CARD_VARIANTS } from '@/components/NFTSale/MainContent/ContentBody/const'
import { formatCountdown } from '@/utils/formatCountdown'
import useUserState from './useUserState'
import useContractState from './useContractState'
import { useWallet } from './useWallet'

const useSaleProccessing = () => {
  const { isConnected } = useWallet()
  const {
    currentState = 0,
    timeToBuy,
    publicStartCountdown,
    price,
    isWhitelistRound,
    whitelistEnd,
  } = useContractState()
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
  const isNftTitle = stageData?.title && stageData.title.includes('[nft]')
  const isTimerPublicDescription =
    stageData?.description && stageData.description.includes('[timerPublic]')

  const descriptionWithTimer = stageData.description?.replace(
    '[timer]',
    formatCountdown(timeToBuy)
  )
  const descriptionWithTimerPublic = stageData.description?.replace(
    '[timerPublic]',
    formatCountdown(publicStartCountdown)
  )
  const titleWithNft = stageData.title?.replace(
    '[nft]',
    isClaimAvaliable ? depositedNfts.toString() : claimedNfts.toString()
  )

  const description = isTimerDescription
    ? descriptionWithTimer
    : isTimerPublicDescription
      ? descriptionWithTimerPublic
      : stageData.description
  const title = isNftTitle ? titleWithNft : stageData.title

  return {
    ...stageData,
    stage,
    title,
    description,
    price,
    isWhitelistDeposited,
    isWhitelistRound,
  }
}

export default useSaleProccessing
