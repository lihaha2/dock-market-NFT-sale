'use client'

import ConnectButton from '@/components/shared/ConnectButton'
import ContentCard from '@/components/shared/ContentCard'
import { ToastProvider } from '@/components/shared/ToastProvider'
import useContractState from '@/hooks/useContractState'
import { CONTENT_CARD_VARIANTS } from './const'
import useUserState from '@/hooks/useUserState'
import { useWallet } from '@/hooks/useWallet'
import { formatCountdown } from '@/utils/formatCountdown'

const ContentSale = () => {
  const { isConnected } = useWallet()
  const { currentState = 0, timeToBuy } = useContractState()
  const {
    whitelistDepositAvailable,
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

  const publicStage = !isConnected ? 'login' : isPublicDepositAvailable ? 'default' : 'ban'

  const stages = [prepareStage, whitelistStage, publicStage]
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
    isClaimAvaliable ? claimedNfts.toString() : depositedNfts.toString()
  )

  const description = isTimerDescription
    ? descriptionWithTimer
    : isNftDescription
      ? descriptionWithNft
      : stageData.description

  return (
    <div>
      <ContentCard
        variant={stageData.variant}
        title={stageData.title}
        description={description}
      >
        {!isConnected && <ConnectButton />}
      </ContentCard>
      <ToastProvider />
    </div>
  )
}

export default ContentSale
