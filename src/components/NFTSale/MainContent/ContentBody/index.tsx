'use client'
import ContentFooter from './ContentFooter'
import ContentStages from './ContentStages'
import ContentSale from './ContentSale'

const ContentBody = () => {
  return (
    <div className='border-mono-950 bg-mono-950 flex w-full flex-col justify-between gap-3 rounded-b-2xl border p-8 backdrop-blur-md'>
      <ContentStages />
      <ContentSale />
      <div className='bg-mono-950 h-px w-full' />
      <ContentFooter />
    </div>
  )
}

export default ContentBody
