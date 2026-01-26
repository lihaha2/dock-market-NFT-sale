import { links } from "@/utils/links"
import Image from "next/image"
import Link from "next/link"
import Button from "./Button"

const Header = () => {
    return (
        <header className="w-full px-32 py-4 relative border-b border-mono-950 flex justify-between items-center overflow-hidden">
            <Link href="/">
                <Image src="/icons/logo.svg" alt="logo" width={62} height={24} />
            </Link>
            <nav className="flex justify-center items-center gap-6 absolute left-1/2 -translate-1/2 top-1/2">
                {links.map((link) => (
                    <Link className="p-2 text-sm text-mono-300 hover:text-mono-100 transition-colors uppercase" key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.title}
                    </Link>
                ))}
            </nav>
            <Button variant="primary" disabled>Connect Wallet</Button>
        </header>
    )
}

export default Header