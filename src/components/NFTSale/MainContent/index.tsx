import ContentHeader from './ContentHeader'
import ContentBody from './ContentBody'

const MainContent = () => {
  return (
    <div className='flex w-full flex-col gap-1'>
      <ContentHeader />
      <ContentBody />
    </div>
  )
}

export default MainContent
