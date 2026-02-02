'use client'
import useContractState from '@/hooks/useContractState'
import useUpdateState from '@/hooks/useUpdateState'
import { getCountdown } from '@/utils/formatCountdown'

const ContentHeader = () => {
  useUpdateState()
  const { timeToBuy, isDepositRound, isClaimRound, nftsSold, maxTotalSupply } =
    useContractState()
  const progress = (nftsSold / Number(maxTotalSupply || 500)) * 100
  const { hours, minutes, seconds } = getCountdown(timeToBuy)

  return (
    <div className='border-mono-950 bg-mono-950 flex items-center justify-between gap-4 rounded-t-2xl border p-5 backdrop-blur-md xl:p-8'>
      {isDepositRound ||
        (isClaimRound && (
          <div className='flex w-full flex-col gap-4'>
            <div className='flex justify-between gap-4'>
              <div className='flex flex-col gap-2'>
                <h3>
                  <span className='text-2xl font-semibold text-green-100'>{nftsSold}</span>
                  <span className='text-mono-500 text-sm'> / {maxTotalSupply || 500}</span>
                </h3>
                <h4 className='text-mono-400 text-sm'>
                  {progress >= 100 ? 'Sold Out' : 'NFTs Sold'}
                </h4>
              </div>
              <h3 className='h-fit rounded-lg border border-[rgba(69,255,75,0.05)] bg-[rgba(69,255,75,0.05)] px-1 py-0.5 text-xs text-green-100'>
                {isClaimRound ? 'SALE IS FINISHED' : 'SALE IS LIVE'}
              </h3>
            </div>
            <div className='border-mono-1000 w-full rounded-[20px] border p-1'>
              <div
                style={{ width: `${progress || 0.1}%` }}
                className='h-2 rounded-[12px] bg-green-100 transition-all duration-300'
              />
            </div>
          </div>
        ))}

      {!isDepositRound && !isClaimRound && (
        <>
          <h2 className='text-mono-100 font-semibold xl:text-2xl xl:leading-7'>
            SALE UPCOMING
          </h2>
          <div className='flex gap-1'>
            <p className='border-mono-950 bg-mono-950 w-[45px] rounded-l-lg border p-2 text-center xl:w-[71px] xl:p-4'>
              <span className='text-mono-100 font-semibold xl:text-2xl xl:leading-7'>
                {hours}
              </span>
              <span className='text-mono-500 text-sm'>H</span>
            </p>
            <p className='border-mono-950 bg-mono-950 w-[45px] border p-2 text-center xl:w-[71px] xl:p-4'>
              <span className='text-mono-100 font-semibold xl:text-2xl xl:leading-7'>
                {minutes}
              </span>
              <span className='text-mono-500 text-sm'>M</span>
            </p>
            <p className='border-mono-950 bg-mono-950 w-[45px] rounded-r-lg border p-2 text-center xl:w-[71px] xl:p-4'>
              <span className='text-mono-100 font-semibold xl:text-2xl xl:leading-7'>
                {seconds}
              </span>
              <span className='text-mono-500 text-sm'>S</span>
            </p>
          </div>
        </>
      )}
    </div>
  )
}

export default ContentHeader
