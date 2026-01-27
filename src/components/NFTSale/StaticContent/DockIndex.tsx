import { Fragment } from 'react/jsx-runtime'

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

const DockIndex = () => {
  return (
    <div className='flex flex-col gap-10'>
      <div className='flex flex-col gap-4'>
        <div className='flex items-center justify-between gap-1'>
          <h2 className='text-mono-100 tracking-[-0.4px] md:text-xl'>Dock Index Fund</h2>
          <p className='text-primary-100 rounded-lg border border-[rgba(68,44,255,0.05)] bg-[rgba(68,44,255,0.05)] px-1 py-0.5 text-xs tracking-[-0.24px] backdrop-blur-sm'>
            Coming Soon
          </p>
        </div>
        <h3 className='text-mono-500 font-geist-mono text-sm leading-[18px]'>
          Holders gain automatic participation in the Dock Index Fund and priority rights in
          the upcoming ecosystem launch.
        </h3>
      </div>
      <div className='flex flex-col gap-4'>
        <h3 className='text-mono-400 text-sm tracking-[-0.28px]'>Index Fund Economics:</h3>
        <div className='flex gap-3 max-md:flex-col'>
          {indexFundBlocks.map((block, i) => (
            <Fragment key={block.title}>
              <div className='bg-mono-900 min-h-px w-full md:h-full md:w-px' />
              <div className='flex w-full flex-col gap-1'>
                <h4 className='text-mono-100 text-sm tracking-[-0.28px]'>{block.title}</h4>
                <p className='text-mono-500 text-xs tracking-[-0.24px]'>{block.description}</p>
              </div>
              {i === indexFundBlocks.length - 1 && (
                <div className='bg-mono-900 h-full w-px md:hidden' />
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DockIndex
