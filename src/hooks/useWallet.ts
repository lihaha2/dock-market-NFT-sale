'use client'
import { modal, networks } from '@/blockchain/config'
import { useAppKitAccount, useAppKitNetwork, useDisconnect } from '@reown/appkit/react'
import type { Address } from 'viem'
import { useBalance } from 'wagmi'

export const useWallet = () => {
  const { address, isConnected, status } = useAppKitAccount()
  const { chainId, switchNetwork } = useAppKitNetwork()
  const { disconnect } = useDisconnect()
  const { data: balance } = useBalance({
    address: address as Address,
    chainId: networks[0].id as number,
  })

  const connectWallet = async () => {
    try {
      modal.open()
    } catch (error) {
      console.error(error)
    }
  }

  const disconnectWallet = () => {
    disconnect()
  }

  return {
    isConnected,
    status,
    chainId,
    address,
    balance,
    switchNetwork,
    connectWallet,
    disconnectWallet,
  }
}
