import type { Address } from 'viem'
import { abi } from './assets/abi'
import { IS_TESTNET } from '@/config'

export const nftSaleContract = {
  address: (IS_TESTNET
    ? '0x093C1aBaf8B763597d28aFD8F4B902F5eE52b010'
    : '0x31EF4CA076Cf6F7B5178f41E9Ac04863D42E32Be') as Address,
  abi,
}
