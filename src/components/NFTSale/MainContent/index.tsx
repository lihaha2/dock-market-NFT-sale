import ContentHeader from './ContentHeader'
import ContentBody from './ContentBody'
import { ToastProvider } from '@/components/shared/ToastProvider'

const MainContent = () => {
  return (
    <div className='flex w-full flex-col gap-1'>
      <ContentHeader />
      <ToastProvider />
      <ContentBody />
    </div>
  )
}

export default MainContent
