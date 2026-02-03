import type { Address } from 'viem'
import { abi } from './assets/abi'
import { IS_TESTNET } from '@/config'

// DockMarketNFTProxy_SEPOLIA = "0x459ebD6198a231f43B3C56E027e1f90C755A5c9e"
// DockMarketNFTSaleProxy_SEPOLIA = "0x39989E8999923f0E914f4c0009a0fB53fF643A72"

export const nftSaleContract = {
  address: (IS_TESTNET ? '0x9397254FCb83A5ed539b50B46B0f470B3bDadfEc' : '0x0') as Address,
  abi,
}
