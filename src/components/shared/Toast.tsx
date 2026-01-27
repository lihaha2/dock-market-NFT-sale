interface ToastProps {
  title: string
  description: string
}
export const Toast = ({ title, description }: ToastProps) => {
  return (
    <div className='flex flex-col gap-2'>
      <h3 className='font-proto-mono text-mono-100 text-base leading-4 font-bold'>{title}</h3>
      <p className='font-geist-mono text-mono-300 text-sm leading-[18px]'>{description}</p>
    </div>
  )
}
