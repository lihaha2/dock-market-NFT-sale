import type { Address } from 'viem'
import { abi } from './assets/abi'
import { IS_TESTNET } from '@/config'

// DockMarketNFTProxy_SEPOLIA = "0x459ebD6198a231f43B3C56E027e1f90C755A5c9e"
// DockMarketNFTSaleProxy_SEPOLIA = "0x39989E8999923f0E914f4c0009a0fB53fF643A72"

export const nftSaleContract = {
  address: (IS_TESTNET ? '0xfE9A889779420eDAE1bBDE4df86407963eC578aD' : '0x0') as Address,
  abi,
}
