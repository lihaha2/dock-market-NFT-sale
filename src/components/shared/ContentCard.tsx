import { cn } from '@/utils/cn'
import Image from 'next/image'
import { ContentCardVariant } from './types'

interface ContentCardProps {
  children?: React.ReactNode
  variant?: ContentCardVariant
  className?: string
  title?: string
  description?: string
}

const iconSrcMap: Record<ContentCardVariant, string> = {
  success: '/icons/circle-check-1.svg',
  ban: '/icons/ban.svg',
  login: '/icons/wallet.svg',
  default: '',
}

const ContentCard = ({
  children,
  className,
  variant = 'default',
  title,
  description,
}: ContentCardProps) => {
  const iconSrc = iconSrcMap[variant]
  return (
    <div
      className={cn('flex w-full flex-col gap-6 rounded-lg border p-5 xl:p-6', className, {
        'border-mono-950 bg-mono-950': variant !== 'success',
        'border-[rgba(69,255,75,0.07)] bg-[rgba(69,255,75,0.1)]': variant === 'success',
      })}
    >
      {variant !== 'default' && (
        <>
          <Image src={iconSrc} alt={variant} width={40} height={40} />
          <div className='flex flex-col gap-2'>
            <h2
              className={cn('text-xl', {
                'text-green-100': variant === 'success',
                'text-mono-100': variant !== 'success',
              })}
            >
              {title}
            </h2>
            <p
              className={cn('font-geist-mono text-sm', {
                'text-[rgba(69,255,75,0.5)]': variant === 'success',
                'text-mono-500': variant !== 'success',
              })}
            >
              {description}
            </p>
          </div>
        </>
      )}
      {children}
    </div>
  )
}

export default ContentCard
