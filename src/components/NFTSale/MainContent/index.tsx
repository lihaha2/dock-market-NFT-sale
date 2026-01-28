import ContentHeader from './ContentHeader'
import ContentBody from './ContentBody'

const MainContent = () => {
  return (
    <div className='flex w-full flex-col gap-1 max-xl:px-4'>
      <ContentHeader />
      <ContentBody />
    </div>
  )
}

export default MainContent
