import { links } from '@/utils/links'
import Image from 'next/image'
import Link from 'next/link'
import ConnectButton from './ConnectButton'

const Header = () => {
  return (
    <header className='border-mono-950 relative flex w-full items-center justify-between overflow-hidden border-b px-6 py-4 xl:px-32'>
      <Link href='/'>
        <Image src='/icons/logo.svg' alt='logo' width={62} height={24} />
      </Link>
      <nav className='absolute top-1/2 left-1/2 flex -translate-1/2 items-center justify-center gap-6 max-lg:hidden'>
        {links.map((link) => (
          <Link
            className='text-mono-300 hover:bg-mono-1000 hover:text-mono-100 active:border-mono-1000 rounded-lg p-2 text-sm uppercase transition-colors'
            key={link.href}
            href={link.href}
            target='_blank'
            rel='noopener noreferrer'
          >
            {link.title}
          </Link>
        ))}
      </nav>
      <ConnectButton />
    </header>
  )
}

export default Header
