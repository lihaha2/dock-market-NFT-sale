import { IS_TESTNET } from '@/config'
import type { Address } from 'viem'
// testnet
import leafsWhitelistT from './testnet/leafsWhitelist.json'
import leafsPublicT from './testnet/leafsPublic.json'
import publicClaimT from './testnet/publicClaim.json'
import whitelistT from './testnet/whitelist.json'
// mainnet
import leafsWhitelistM from './mainnet/leafsWhitelist.json'
import leafsPublicM from './mainnet/leafsPublic.json'
import publicClaimM from './mainnet/publicClaim.json'
import whitelistM from './mainnet/whitelist.json'

type Leafs = Record<Address, Address>
type Amounts = Record<Address, string>

const leafsWhitelist = (IS_TESTNET ? leafsWhitelistT : leafsWhitelistM) as Leafs
const leafsPublic = (IS_TESTNET ? leafsPublicT : leafsPublicM) as Leafs
const publicClaim = (IS_TESTNET ? publicClaimT : publicClaimM) as Amounts
const whitelist = (IS_TESTNET ? whitelistT : whitelistM) as Amounts

export { leafsWhitelist, leafsPublic, publicClaim, whitelist }
