'use client'
import useContractState from '@/hooks/useContractState'
import ContentDepositInfo from './ContentDepositInfo'
import { formatEther } from 'viem'
import { usePrice } from '@/api/prices'
import { formatCurrency } from '@/utils/format'

const ContentDeposit = () => {
  const { data: ethPriceUsd } = usePrice()
  const { isWhitelistRound, publicPrice, whitelistPrice } = useContractState()
  const priceEth = isWhitelistRound ? whitelistPrice || 0n : publicPrice || 0n

  return (
    <div className='flex w-full justify-between gap-6 max-xl:flex-col max-xl:gap-3'>
      <div className='flex w-full flex-col gap-3'>
        <h4 className='text-mono-400 text-xs tracking-[-0.24px] xl:text-sm'>Price:</h4>
        <div className='border-mono-950 bg-mono-950 flex w-full flex-col gap-1 rounded-lg border px-2 py-1 xl:py-3'>
          <p className='text-mono-100 font-semibold tracking-[-0.48px] xl:text-2xl xl:leading-7'>
            {formatEther(priceEth)} ETH
          </p>
          <span className='text-mono-500 text-xs leading-none tracking-[-0.24px] xl:text-sm'>
            {formatCurrency((ethPriceUsd || 0) * Number(formatEther(priceEth)))}
          </span>
        </div>
      </div>
      <ContentDepositInfo />
    </div>
  )
}

export default ContentDeposit
