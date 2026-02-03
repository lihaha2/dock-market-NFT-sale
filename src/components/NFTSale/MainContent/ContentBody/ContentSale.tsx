'use client'

import ConnectButton from '@/components/shared/ConnectButton'
import ContentCard from '@/components/shared/ContentCard'
import { useWallet } from '@/hooks/useWallet'
import useSaleProccessing from '@/hooks/useSaleProccessing'
import ContentDeposit from './ContentDeposit'
import { useClaim } from '@/api/nftSale'
import Button from '@/components/shared/Button'
import { useDeposit } from '@/hooks/useDeposit'

const ContentSale = () => {
  const { isConnected, balance } = useWallet()
  const { stage, variant, title, description, price, isWhitelistDeposited, isWhitelistRound } =
    useSaleProccessing()

  const { isApproving, isTxLoading, isLoading, deposit } = useDeposit()
  const isNotEnoughBalance = !balance || balance.value < price + 2000000000000000n // with fee buffer
  const isWhitelistDepositUnAvailable = isWhitelistRound && isWhitelistDeposited
  const isDisabled = isNotEnoughBalance || isLoading || isWhitelistDepositUnAvailable

  const {
    isApproving: isClaimApproving,
    isTxLoading: isClaimTxLoading,
    isLoading: isClaimLoading,
    claim,
  } = useClaim()

  const isNotEnoughBalanceToClaim = !balance || balance.value < 2000000000000000n // with fee buffer
  const isDisabledToClaim = isNotEnoughBalanceToClaim || isClaimLoading

  return (
    <ContentCard variant={variant} title={title} description={description}>
      {!isConnected && <ConnectButton />}
      {variant === 'default' && <ContentDeposit />}
      {variant === 'default' && (
        <Button onClick={deposit} disabled={isDisabled}>
          {isApproving && 'Approve transaction...'}
          {isTxLoading && 'Depositing...'}
          {!isLoading && !isWhitelistDepositUnAvailable && !isNotEnoughBalance && 'Deposit'}
          {isWhitelistDepositUnAvailable && 'ALREADY RESERVED'}
          {isNotEnoughBalance &&
            !isLoading &&
            !isWhitelistDepositUnAvailable &&
            'NOT ENOUGH BALANCE'}
        </Button>
      )}
      {stage === 'claimable' && (
        <Button onClick={claim} disabled={isDisabledToClaim}>
          {isClaimApproving && 'Approve transaction...'}
          {isClaimTxLoading && 'Claiming...'}
          {!isClaimLoading && !isNotEnoughBalanceToClaim && 'Claim Your Membership'}
          {isNotEnoughBalanceToClaim && !isClaimLoading && 'NOT ENOUGH BALANCE'}
        </Button>
      )}
    </ContentCard>
  )
}

export default ContentSale
