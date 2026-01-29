import { cn } from '@/utils/cn'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
}

const Button = ({ variant = 'primary', children, className, ...props }: ButtonProps) => {
  return (
    <button
      className={cn(
        'group rounded-lg border p-2.5 backdrop-blur-sm transition-colors duration-300',
        'disabled:border-mono-1000 disabled:bg-mono-900',
        className,
        {
          'border-mono-1000 bg-green-100 hover:not-disabled:bg-[linear-gradient(0deg,rgba(0,0,0,0.20)0%,rgba(0,0,0,0.20)100%)]':
            variant === 'primary',
          'border-mono-1000 bg-primary-100 hover:not-disabled:bg-primary-200':
            variant === 'secondary',
          'border-mono-1000 bg-mono-1000 hover:not-disabled:bg-mono-900':
            variant === 'outline',
        }
      )}
      {...props}
    >
      <p
        className={cn(
          'font-proto-mono group-disabled:text-mono-500 flex items-center justify-center gap-1 text-sm',
          {
            'font-semibold text-black': variant === 'primary',
            'text-mono-100': variant === 'secondary' || variant === 'outline',
          }
        )}
      >
        {children}
      </p>
    </button>
  )
}

export default Button
