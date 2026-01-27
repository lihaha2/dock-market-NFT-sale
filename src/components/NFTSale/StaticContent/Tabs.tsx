'use client'
import { useSaleData } from '@/api/nftSale'
import { networks } from '@/blockchain/config'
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
        Read Article →
      </Link>
    ),
    description: 'on X',
  },
]

const Tabs = ({ ethPriceUsd }: { ethPriceUsd: number }) => {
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
  const priceUsd = (ethPriceUsd * priceEth).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const blocks = getBlocks({ network: networks[0].name, priceEth, priceUsd })
  return (
    <div className='flex gap-2'>
      {blocks.map((block, i) => (
        <Fragment key={block.label}>
          <div className='bg-mono-900 h-full w-px' />
          <div className='flex w-full flex-col gap-3'>
            <h3 className='text-mono-400 text-xs tracking-[-0.24px]'>{block.label}</h3>
            <div className='flex flex-col gap-1'>
              <h4 className='text-mono-100 text-sm tracking-[-0.28px]'>{block.title}</h4>
              <p className='text-mono-500 text-xs tracking-[-0.24px]'>{block.description}</p>
            </div>
          </div>
          {i === blocks.length - 1 && <div className='bg-mono-900 h-full w-px md:hidden' />}
        </Fragment>
      ))}
    </div>
  )
}

export default Tabs
