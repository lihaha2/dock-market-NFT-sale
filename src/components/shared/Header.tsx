import { links } from '@/utils/links'
import Image from 'next/image'
import Link from 'next/link'
import Button from './Button'

const Header = () => {
  return (
    <header className='border-mono-950 relative flex w-full items-center justify-between overflow-hidden border-b px-32 py-4'>
      <Link href='/'>
        <Image src='/icons/logo.svg' alt='logo' width={62} height={24} />
      </Link>
      <nav className='absolute top-1/2 left-1/2 flex -translate-1/2 items-center justify-center gap-6'>
        {links.map((link) => (
          <Link
            className='text-mono-300 hover:text-mono-100 p-2 text-sm uppercase transition-colors'
            key={link.href}
            href={link.href}
            target='_blank'
            rel='noopener noreferrer'
          >
            {link.title}
          </Link>
        ))}
      </nav>
      <Button variant='primary' disabled>
        Connect Wallet
      </Button>
    </header>
  )
}

export default Header
