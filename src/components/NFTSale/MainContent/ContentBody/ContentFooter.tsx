'use client'
import Image from 'next/image'
import { Tooltip } from 'react-tooltip'

const ContentFooter = () => {
  return (
    <div className='flex flex-col gap-4'>
      <div className='flex items-center gap-2'>
        <h3 className='text-mono-500 text-sm tracking-[-0.28px]'>Split distribution</h3>
        <Image
          src='/icons/info.svg'
          alt='nft-sale-body'
          width={16}
          height={16}
          className='cursor-pointer transition-opacity hover:opacity-80'
          data-tooltip-id='info-tooltip'
        />
        <Tooltip
          id='info-tooltip'
          className='main-tooltip max-w-[340px]'
          content={`Holders gain automatic participation in\nthe Dock Index Fund and priority\nrights in the upcoming ecosystem\nlaunch.`}
        />
      </div>
      <div className='flex gap-1'>
        <div className='border-mono-950 bg-mono-950 flex w-full flex-col gap-2 rounded-l-lg border p-4'>
          <h4 className='font-geist-mono text-mono-400 text-sm tracking-[-0.28px]'>
            Index Fund
          </h4>
          <p className='text-mono-100 font-semibold'>50%</p>
        </div>
        <div className='border-mono-950 bg-mono-950 flex w-full flex-col gap-2 rounded-r-lg border p-4'>
          <h4 className='font-geist-mono text-mono-400 text-sm tracking-[-0.28px]'>
            Treasury
          </h4>
          <p className='text-mono-100 font-semibold'>50%</p>
        </div>
      </div>
    </div>
  )
}

export default ContentFooter
