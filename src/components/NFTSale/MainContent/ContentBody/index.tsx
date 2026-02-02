import ContentFooter from './ContentFooter'
import ContentStages from './ContentStages'
import ContentSale from './ContentSale'

const ContentBody = () => {
  return (
    <div className='border-mono-950 bg-mono-950 flex h-full w-full flex-col justify-between gap-5 rounded-b-2xl border p-5 backdrop-blur-md xl:gap-3 xl:p-8'>
      <ContentStages />
      <ContentSale />
      <div className='bg-mono-950 h-px w-full' />
      <ContentFooter />
    </div>
  )
}

export default ContentBody
