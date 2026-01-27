import { getPrice } from '@/api/prices'
import DockIndex from './DockIndex'
import Tabs from './Tabs'

const StaticContent = async () => {
  const price = await getPrice()

  return (
    <div className='flex w-full flex-col justify-between gap-10 lg:max-w-[512px]'>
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
        <Tabs ethPriceUsd={price} />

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
