import { cn } from '@/utils/cn'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
}

const Button = ({ variant = 'primary', children, ...props }: ButtonProps) => {
  return (
    <button
      className={cn(
        'group flex items-center justify-center gap-1 rounded-lg border p-2.5 backdrop-blur-sm',
        'disabled:border-mono-1000 disabled:bg-mono-900',
        {
          'border-mono-1000 bg-green-100 backdrop-blur-sm transition-colors hover:not-disabled:bg-[linear-gradient(0deg,rgba(0,0,0,0.20)0%,rgba(0,0,0,0.20)100%)]':
            variant === 'primary',
          'bg-white text-black': variant === 'secondary',
        }
      )}
      {...props}
    >
      <p className={cn('font-proto-mono group-disabled:text-mono-500 text-sm text-black')}>
        {children}
      </p>
    </button>
  )
}

export default Button
