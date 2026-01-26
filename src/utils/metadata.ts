import type { Metadata } from "next";

const title = 'Dock Prime Membership'
const description = 'An exclusive collection of 500 NFTs providing priority access to the Dock Index Fund and the future of decentralized markets.'
const images = [{ url: 'https://prime.dock.markets/images/preview.png', width: 1201, height: 631 }]

export const metadata: Metadata = {
    title,
    description,
    openGraph: {
        images,
        siteName: 'Dock.markets',
        type: 'website',
    },
    twitter: {
        title,
        description,
        card: 'summary_large_image',
        images,
    },
    referrer: 'origin',
    robots: { index: true, follow: true },
}