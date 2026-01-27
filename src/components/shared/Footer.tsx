import Image from 'next/image'
import Link from 'next/link'

const Footer = () => {
  return (
    <>
      <footer className='flex flex-col gap-4 px-6 py-8 md:px-32'>
        <Link href='/' className='w-fit'>
          <Image src='/icons/logo.svg' alt='logo' width={62} height={24} />
        </Link>
        <p className='text-mono-400 text-xs tracking-[-0.24px]'>
          Dock.Markets • {new Date().getFullYear()}
        </p>
      </footer>
      <Image
        src='/images/dockCard.png'
        alt='dock-card'
        width={288}
        height={266}
        loading='eager'
        className='fixed right-0 bottom-0 transition-all duration-300 hover:translate-y-0 max-md:h-[145px] max-md:w-[157px] md:translate-y-28'
      />
    </>
  )
}

export default Footer
