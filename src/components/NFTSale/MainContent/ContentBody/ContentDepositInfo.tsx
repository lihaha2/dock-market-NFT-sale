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
        <h4 className='text-mono-400 text-xs tracking-[-0.24px] xl:text-sm'>
          Your Allocation:
        </h4>
        <div className='border-mono-950 bg-mono-950 flex w-full flex-col gap-1 rounded-lg border p-2 xl:px-2 xl:py-3'>
          <p className='text-mono-100 font-semibold tracking-[-0.48px] xl:text-2xl xl:leading-7'>
            {depositedNfts} NFT{depositedNfts > 1 ? 's' : ''}
          </p>
          <span className='text-mono-500 text-xs leading-none tracking-[-0.24px] xl:text-sm'>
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
        <h4 className='text-mono-400 text-xs tracking-[-0.24px] xl:text-sm'>Time left:</h4>
        <div className='flex gap-1'>
          <p className='border-mono-950 bg-mono-950 w-full rounded-l-lg border p-2 text-center xl:h-[72px] xl:px-4 xl:py-5'>
            <span className='text-mono-100 font-semibold xl:text-2xl xl:leading-7'>
              {hours}
            </span>
            <span className='text-mono-500 text-sm'>H</span>
          </p>
          <p className='border-mono-950 bg-mono-950 w-full border p-2 text-center xl:h-[72px] xl:px-4 xl:py-5'>
            <span className='text-mono-100 font-semibold xl:text-2xl xl:leading-7'>
              {minutes}
            </span>
            <span className='text-mono-500 text-sm'>M</span>
          </p>
          <p className='border-mono-950 bg-mono-950 w-full rounded-r-lg border p-2 text-center xl:h-[72px] xl:px-4 xl:py-5'>
            <span className='text-mono-100 font-semibold xl:text-2xl xl:leading-7'>
              {seconds}
            </span>
            <span className='text-mono-500 text-sm'>S</span>
          </p>
        </div>
      </div>
    )
  return null
}

export default ContentDepositInfo
