import { Toast } from '@/components/shared/Toast'
import { toast as toastify } from 'react-toastify'
import Image from 'next/image'

export default function toast(
  type: 'info' | 'success' | 'error' | 'warning',
  title: string,
  description: string
) {
  switch (type) {
    case 'info':
      return toastify.info(<Toast title={title} description={description} />, {
        icon: (
          <div className='h-10 w-10'>
            <Image width={40} height={40} src='/icons/circle-alert.svg' alt='info' />
          </div>
        ),
      })
    case 'success':
      return toastify.success(<Toast title={title} description={description} />, {
        icon: (
          <div className='h-10 w-10'>
            <Image width={40} height={40} src='/icons/circle-check.svg' alt='success' />
          </div>
        ),
      })
    case 'warning':
      return toastify.warning(<Toast title={title} description={description} />, {
        icon: (
          <div className='h-10 w-10'>
            <Image width={40} height={40} src='/icons/circle-warning.svg' alt='warning' />
          </div>
        ),
      })
    case 'error':
      return toastify.error(<Toast title={title} description={description} />, {
        icon: (
          <div className='h-10 w-10'>
            <Image width={40} height={40} src='/icons/circle-cross.svg' alt='error' />
          </div>
        ),
      })
  }
}
