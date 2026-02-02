'use client'

import useContractState from '@/hooks/useContractState'
import { cn } from '@/utils/cn'
import { formatDate } from '@/utils/format'
import { formatCountdown } from '@/utils/formatCountdown'
import Image from 'next/image'

const ContentStages = () => {
  const {
    whitelistStart,
    publicStart,
    isWhitelistRound,
    isDepositRound,
    isPublicRound,
    isClaimRound,
    timeToBuy,
  } = useContractState()
  const whitelistStartDate = formatDate(new Date(whitelistStart))
  const publicStartDate = formatDate(new Date(publicStart))

  return (
    <>
      {(isDepositRound || isClaimRound) && (
        <div className='flex w-full gap-2 xl:gap-3'>
          <div
            className={cn(
              'border-mono-1000 bg-mono-1000 flex items-center justify-between rounded-[20px] border px-3 py-2 whitespace-nowrap xl:gap-2',
              {
                'w-full': isWhitelistRound || isClaimRound,
                'justify-center max-[1460px]:hidden': isClaimRound,
              }
            )}
          >
            <p className='text-mono-400 text-sm tracking-[-0.28px]'>
              {isWhitelistRound && (
                <>
                  <span className='max-xl:hidden'>Whitelist ROUND FCFS:</span>
                  <span className='xl:hidden'>Whitelist:</span>
                </>
              )}
              {!isWhitelistRound && (
                <>
                  <span className='max-xl:hidden'>Whitelist Finished</span>
                  <span className='xl:hidden'>WL Over</span>
                </>
              )}
            </p>
            {isWhitelistRound && (
              <p className='text-mono-100 text-sm'>
                {formatCountdown(timeToBuy)} <span className='max-xl:hidden'>Left</span>
              </p>
            )}
          </div>
          <Image
            className={cn({ 'max-[1460px]:hidden': isClaimRound })}
            src='/icons/arrow-right.svg'
            alt='arrow-right'
            width={12}
            height={8}
          />
          <div
            className={cn(
              'border-mono-1000 bg-mono-1000 flex items-center justify-between gap-2 rounded-[20px] border px-3 py-2 whitespace-nowrap',
              {
                'w-full': isPublicRound || isClaimRound,
                'justify-center max-xl:hidden': isClaimRound,
              }
            )}
          >
            <p className='text-mono-400 text-sm tracking-[-0.28px] whitespace-nowrap'>
              {isDepositRound && (
                <>
                  Public<span className='max-xl:hidden'> round</span>
                  {isPublicRound ? ':' : ''}
                </>
              )}
              {!isDepositRound && 'Public Finished'}
            </p>
            {isPublicRound && <p className='text-mono-100 text-sm tracking-[-0.28px]'>FCFS</p>}
          </div>
          {isClaimRound && (
            <>
              <Image
                className='max-xl:hidden'
                src='/icons/arrow-right.svg'
                alt='arrow-right'
                width={12}
                height={8}
              />
              <div
                className={cn(
                  'flex items-center justify-between gap-2 rounded-[20px] border border-[rgba(69,255,75,0.15)] bg-[rgba(69,255,75,0.15)] px-3 py-2 whitespace-nowrap',
                  {
                    'w-full': isClaimRound,
                    'justify-center': isClaimRound,
                  }
                )}
              >
                <p className='text-sm whitespace-nowrap text-green-100'>Claim Live</p>
              </div>
            </>
          )}
        </div>
      )}
      {!isDepositRound && !isClaimRound && (
        <div className='flex gap-1'>
          <div className='border-mono-950 bg-mono-950 flex w-full flex-col gap-2 rounded-l-lg border p-3 xl:p-4'>
            <h4 className='font-geist-mono text-mono-400 text-sm tracking-[-0.28px]'>
              Whitelist Round
            </h4>
            <p className='text-mono-100 max-xl:text-sm xl:font-semibold'>
              {whitelistStartDate}
            </p>
          </div>
          <div className='border-mono-950 bg-mono-950 flex w-full flex-col gap-2 rounded-r-lg border p-3 xl:p-4'>
            <h4 className='font-geist-mono text-mono-400 text-sm tracking-[-0.28px]'>
              Public Round
            </h4>
            <p className='text-mono-100 max-xl:text-sm xl:font-semibold'>{publicStartDate}</p>
          </div>
        </div>
      )}
    </>
  )
}

export default ContentStages
