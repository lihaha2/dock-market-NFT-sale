'use client'
import useContractState from '@/hooks/useContractState'
import useUserState from '@/hooks/useUserState'
import { getCountdown } from '@/utils/formatCountdown'

const ContentDepositInfo = () => {
  const { depositedNfts, presaleDeposited, whitelistDeposited, publicDeposited } =
    useUserState()
  const { timeToBuy, isWhitelistRound } = useContractState()
  const { hours, minutes, seconds } = getCountdown(timeToBuy)

  if (depositedNfts) {
    return (
      <div className='flex w-full flex-col gap-3'>
        <h4 className='text-mono-400 text-sm tracking-[-0.24px]'>Your Allocation:</h4>
        <div className='border-mono-950 bg-mono-950 flex w-full flex-col gap-1 rounded-lg border px-2 py-3'>
          <p className='text-mono-100 text-2xl leading-7 font-semibold tracking-[-0.48px]'>
            {depositedNfts} NFT{depositedNfts > 1 ? 's' : ''}
          </p>
          <span className='text-mono-500 text-sm leading-none tracking-[-0.24px]'>
            {presaleDeposited ? 'PRESALE' : ''}
            {presaleDeposited && (whitelistDeposited || publicDeposited) ? ' + ' : ''}
            {whitelistDeposited ? 'WHITELIST' : ''}
            {whitelistDeposited && publicDeposited ? ' + ' : ''}
            {publicDeposited ? 'PUBLIC' : ''}
          </span>
        </div>
      </div>
    )
  }

  if (isWhitelistRound)
    return (
      <div className='flex w-full flex-col gap-3'>
        <h4 className='text-mono-400 text-sm tracking-[-0.24px]'>Time left:</h4>
        <div className='flex gap-1'>
          <p className='border-mono-950 bg-mono-950 h-[72px] w-full rounded-l-lg border px-4 py-5 text-center'>
            <span className='text-mono-100 text-2xl leading-7 font-semibold'>{hours}</span>
            <span className='text-mono-500 text-sm'>H</span>
          </p>
          <p className='border-mono-950 bg-mono-950 h-[72px] w-full border px-4 py-5 text-center'>
            <span className='text-mono-100 text-2xl leading-7 font-semibold'>{minutes}</span>
            <span className='text-mono-500 text-sm'>M</span>
          </p>
          <p className='border-mono-950 bg-mono-950 h-[72px] w-full rounded-r-lg border px-4 py-5 text-center'>
            <span className='text-mono-100 text-2xl leading-7 font-semibold'>{seconds}</span>
            <span className='text-mono-500 text-sm'>S</span>
          </p>
        </div>
      </div>
    )
  return null
}

export default ContentDepositInfo
