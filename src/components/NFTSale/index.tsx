import MainContent from './MainContent'
import StaticContent from './StaticContent'
import DockIndex from './StaticContent/DockIndex'

const NFTSale = () => {
  return (
    <div className='flex w-full justify-between gap-24 max-md:flex-col'>
      <StaticContent />
      <MainContent />
      <div className='block p-6 py-10 md:hidden'>
        <DockIndex />
      </div>
    </div>
  )
}

export default NFTSale
