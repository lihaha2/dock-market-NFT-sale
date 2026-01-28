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
    <div className='flex w-full justify-between gap-6'>
      <div className='flex w-full flex-col gap-3'>
        <h4 className='text-mono-400 text-sm tracking-[-0.24px]'>Price:</h4>
        <div className='border-mono-950 bg-mono-950 flex w-full flex-col gap-1 rounded-lg border px-2 py-3'>
          <p className='text-mono-100 text-2xl leading-7 font-semibold tracking-[-0.48px]'>
            {formatEther(priceEth)} ETH
          </p>
          <span className='text-mono-500 text-sm leading-none tracking-[-0.24px]'>
            {formatCurrency((ethPriceUsd || 0) * Number(formatEther(priceEth)))}
          </span>
        </div>
      </div>
      <ContentDepositInfo />
    </div>
  )
}

export default ContentDeposit
