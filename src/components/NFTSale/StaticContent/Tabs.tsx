'use client'
import { useSaleData } from '@/api/nftSale'
import { usePrice } from '@/api/prices'
import { networks } from '@/blockchain/config'
import { formatCurrency } from '@/utils/format'
import Link from 'next/link'
import { Fragment } from 'react/jsx-runtime'
import { formatEther } from 'viem'

const getBlocks = ({
  network,
  priceEth,
  priceUsd,
}: {
  network: string
  priceEth: number
  priceUsd: string
}) => [
  {
    label: 'Network',
    title: network,
    description: 'ERc-721',
  },
  {
    label: 'Price',
    title: `${priceEth} ETH`,
    description: `${priceUsd}`,
  },
  {
    label: 'Utilities',
    title: (
      <Link href='https://x.com/dockmarkets' target='_blank'>
        <span className='max-xl:hidden'>Read</span> Article →
      </Link>
    ),
    description: 'on X',
  },
]

const Tabs = () => {
  const { data: ethPriceUsd } = usePrice()
  const { data: saleData } = useSaleData()
  const priceEth = Number(
    Number(
      formatEther(
        saleData?.currentState === 1
          ? saleData?.whitelistPrice || 0n
          : saleData?.publicPrice || 0n
      )
    ).toFixed(4)
  )
  const priceUsd = formatCurrency((ethPriceUsd || 0) * priceEth)
  const blocks = getBlocks({ network: networks[0].name, priceEth, priceUsd })
  return (
    <div className='flex gap-2'>
      {blocks.map((block, i) => (
        <Fragment key={block.label}>
          <div className='bg-mono-900 w-px xl:h-full' />
          <div className='flex w-full flex-col gap-3'>
            <h3 className='text-mono-400 text-xs tracking-[-0.24px] max-xl:text-center'>
              {block.label}
            </h3>
            <div className='flex flex-col gap-1'>
              <h4 className='text-mono-100 text-sm tracking-[-0.28px] max-xl:text-center'>
                {block.title}
              </h4>
              <p className='text-mono-500 text-xs tracking-[-0.24px] max-xl:text-center'>
                {block.description}
              </p>
            </div>
          </div>
          {i === blocks.length - 1 && <div className='bg-mono-900 w-px xl:hidden' />}
        </Fragment>
      ))}
    </div>
  )
}

export default Tabs
