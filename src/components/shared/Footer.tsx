import Image from 'next/image'

const Footer = () => {
  return (
    <Image
      src='/images/dockCard.png'
      alt='dock-card'
      width={288}
      height={266}
      className='fixed right-0 bottom-0 transition-all duration-300 hover:translate-y-0 max-md:h-[145px] max-md:w-[157px] md:translate-y-28'
    />
  )
}

export default Footer
