import localFont from 'next/font/local'
import { Geist_Mono } from "next/font/google";

const ProtoMono = localFont({
    src: [
        {
            path: '../../public/fonts/ProtoMonoRegular.ttf',
            weight: '400',
        },
        {
            path: '../../public/fonts/ProtoMonoLight.ttf',
            weight: '300',
        },
        {
            path: '../../public/fonts/ProtoMonoMedium.ttf',
            weight: '500',
        },
        {
            path: '../../public/fonts/ProtoMonoSemiBold.ttf',
            weight: '600',
        },
    ],
    preload: true,
    display: 'swap',
    variable: '--font-proto-mono',
    fallback: ['sans-serif'],
})

const GeistMono = Geist_Mono({
    variable: "--font-geist-mono",
    preload: true,
    display: 'swap',
    fallback: ['monospace'],
    subsets: ["latin"],
});

export { ProtoMono, GeistMono }