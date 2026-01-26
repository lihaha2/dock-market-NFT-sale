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
    >
      {isConnected && <Image src='/icons/eth.svg' alt='wallet' width={14} height={14} />}
      {!isConnected ? 'Connect Wallet' : formatWalletAddress(address)}
    </Button>
  )
}

export default ConnectButton
