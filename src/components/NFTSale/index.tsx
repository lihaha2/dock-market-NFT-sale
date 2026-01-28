import MainContent from './MainContent'
import StaticContent from './StaticContent'
import DockIndex from './StaticContent/DockIndex'

const NFTSale = () => {
  return (
    <div className='flex w-full justify-between max-xl:flex-col xl:gap-24'>
      <StaticContent />
      <MainContent />
      <div className='block p-6 py-10 xl:hidden'>
        <DockIndex />
      </div>
    </div>
  )
}

export default NFTSale
