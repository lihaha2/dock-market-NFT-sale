import Link from 'next/link'
import { Fragment } from 'react/jsx-runtime'
import DockIndex from './DockIndex'

const blocks = [
  {
    label: 'Network',
    title: 'Ethereum',
    description: 'ERc-721',
  },
  {
    label: 'Price',
    title: '0.0816 ETH',
    description: '$200.00',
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

const StaticContent = () => {
  return (
    <div className='flex w-full flex-col justify-between gap-10'>
      <div className='flex w-full flex-col gap-10 max-md:p-4'>
        <div className='border-mono-100 w-full border-t'>
          <div className='decor bg-mono-100 h-2 w-24' />
        </div>
        <div className='flex flex-col gap-2'>
          <h1 className='flex flex-col text-[52px] leading-none font-semibold tracking-[-1.28px] max-md:text-center md:text-[64px] md:leading-16'>
            <span className='text-mono-100'>DOCK PRIME</span>
            <span className='text-primary-100'>MEMBERSHIP</span>
          </h1>
          <h2 className='text-mono-500 font-geist-mono text-sm leading-[18px] max-md:text-center'>
            An exclusive collection of 500 NFTs providing priority access to the Dock Index
            Fund and the future of decentralized markets.
          </h2>
        </div>
        <div className='flex gap-2'>
          {blocks.map((block, i) => (
            <Fragment key={block.label}>
              <div className='bg-mono-900 h-full w-px' />
              <div className='flex w-full flex-col gap-3'>
                <h3 className='text-mono-400 text-xs tracking-[-0.24px]'>{block.label}</h3>
                <div className='flex flex-col gap-1'>
                  <h4 className='text-mono-100 text-sm tracking-[-0.28px]'>{block.title}</h4>
                  <p className='text-mono-500 text-xs tracking-[-0.24px]'>
                    {block.description}
                  </p>
                </div>
              </div>
              {i === blocks.length - 1 && (
                <div className='bg-mono-900 h-full w-px md:hidden' />
              )}
            </Fragment>
          ))}
        </div>

        <div className='border-mono-800 w-full rotate-180 border-t'>
          <div className='decor bg-mono-800 h-2 w-24' />
        </div>
      </div>
      <div className='hidden md:block'>
        <DockIndex />
      </div>
    </div>
  )
}

export default StaticContent
