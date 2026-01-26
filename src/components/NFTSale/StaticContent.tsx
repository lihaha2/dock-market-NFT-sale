import Link from 'next/link'
import { Fragment } from 'react/jsx-runtime'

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

const indexFundBlocks = [
  {
    title: '$100',
    description: 'share of the 50k initial Dock Index Fund per NFT',
  },
  {
    title: '60%',
    description: 'of profit distributed to Dock Prime holders',
  },
  {
    title: '40%',
    description: 'of profit retained to grow & compound the index fund',
  },
]

const StaticContent = () => {
  return (
    <div className='flex w-full flex-col justify-between gap-10'>
      <div className='flex w-full flex-col gap-10'>
        <div className='border-mono-100 w-full border-t'>
          <div className='decor bg-mono-100 h-2 w-24' />
        </div>
        <div className='flex flex-col gap-2'>
          <h1 className='flex flex-col text-[64px] leading-16 font-semibold tracking-[-1.28px]'>
            <span className='text-mono-100'>DOCK PRIME</span>
            <span className='text-primary-100'>MEMBERSHIP</span>
          </h1>
          <h2 className='text-mono-500 font-geist-mono text-sm leading-[18px]'>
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
                  <p className='text-mono-400 text-xs tracking-[-0.24px]'>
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
      <div className='flex flex-col gap-10'>
        <div className='flex flex-col gap-4'>
          <div className='flex items-center justify-between gap-1'>
            <h2 className='text-mono-100 text-xl tracking-[-0.4px]'>Dock Index Fund</h2>
            <p className='text-primary-100 rounded-lg border border-[rgba(68,44,255,0.05)] bg-[rgba(68,44,255,0.05)] px-1 py-0.5 text-xs tracking-[-0.24px] backdrop-blur-sm'>
              Coming Soon
            </p>
          </div>
          <h3 className='text-mono-500 font-geist-mono text-sm leading-[18px]'>
            An exclusive collection of 500 NFTs providing priority access to the Dock Index
            Fund and the future of decentralized markets.
          </h3>
        </div>
        <div className='flex flex-col gap-4'>
          <h3 className='text-mono-400 text-sm tracking-[-0.28px]'>Index Fund Economics:</h3>
          <div className='flex gap-2'>
            {indexFundBlocks.map((block, i) => (
              <Fragment key={block.title}>
                <div className='bg-mono-900 h-full w-px' />
                <div className='flex flex-col gap-1'>
                  <h4 className='text-mono-100 text-sm tracking-[-0.28px]'>{block.title}</h4>
                  <p className='text-mono-400 text-xs tracking-[-0.24px]'>
                    {block.description}
                  </p>
                </div>
                {i === blocks.length - 1 && (
                  <div className='bg-mono-900 h-full w-px md:hidden' />
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StaticContent
