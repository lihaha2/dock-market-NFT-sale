import Image from "next/image"

const Footer = () => {
    return (
        <Image
            src="/images/dockCard.png"
            alt="dock-card"
            width={288}
            height={266}
            className="max-md:w-[157px] max-md:h-[145px] fixed bottom-0 right-0 md:translate-y-28 hover:translate-y-0 transition-all duration-300"
        />
    )
}

export default Footer