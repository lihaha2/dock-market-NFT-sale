'use client'
import { useWallet } from '@/hooks/useWallet'
import Button from './Button'
import Image from 'next/image'
import { formatWalletAddress } from '@/utils/format'

const ConnectButton = () => {
  const { connectWallet, disconnectWallet, isConnected, address } = useWallet()

  return (
    <Button
      variant={isConnected ? 'outline' : 'secondary'}
      onClick={isConnected ? disconnectWallet : connectWallet}
      className='group relative'
    >
      {isConnected && (
        <Image
          className='transition-opacity duration-300 group-hover:opacity-0'
          src='/icons/eth.svg'
          alt='wallet'
          width={14}
          height={14}
        />
      )}
      {!isConnected ? (
        'Connect Wallet'
      ) : (
        <>
          <span className='transition-opacity duration-300 group-hover:opacity-0'>
            {formatWalletAddress(address)}
          </span>
          <span className='absolute left-1/2 -translate-x-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
            Disconnect
          </span>
        </>
      )}
    </Button>
  )
}

export default ConnectButton
