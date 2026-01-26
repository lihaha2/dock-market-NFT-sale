'use client'
import { modal } from '@/blockchain/config'
import { useAppKitAccount, useAppKitNetwork, useDisconnect } from '@reown/appkit/react'

export const useWallet = () => {
  const { address, isConnected, status } = useAppKitAccount()
  const { chainId, switchNetwork } = useAppKitNetwork()
  const { disconnect } = useDisconnect()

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
    switchNetwork,
    connectWallet,
    disconnectWallet,
  }
}
