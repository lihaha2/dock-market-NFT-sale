import { GeistMono, ProtoMono } from '../../public/fonts'
import './globals.css'
import Providers from '@/providers'
import { cookieToInitialState } from '@wagmi/core'
import { config } from '@/blockchain/config'
import { headers } from 'next/headers'
import Header from '@/components/shared/Header'
import Footer from '@/components/shared/Footer'
export { metadata } from '@/utils/metadata'

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const initialState = cookieToInitialState(config, (await headers()).get('cookie'))
  return (
    <html lang='en'>
      <body
        className={`${ProtoMono.variable} ${GeistMono.variable} mx-auto max-w-[1512px] antialiased`}
      >
        <Providers initialState={initialState}>
          <Header />
          <main className='xl:px-32 xl:py-12'>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
