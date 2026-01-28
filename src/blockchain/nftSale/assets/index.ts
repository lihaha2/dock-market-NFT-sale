import { IS_TESTNET } from '@/config'
import type { Address } from 'viem'
// testnet
import leafsWhitelistT from './testnet/leafsWhitelist.json'
import leafsPresaleClaimT from './testnet/leafsPresaleClaim.json'
import presaleClaimT from './testnet/presaleClaim.json'
import whitelistT from './testnet/whitelist.json'
// mainnet
import leafsWhitelistM from './mainnet/leafsWhitelist.json'
import leafsPresaleClaimM from './mainnet/leafsPresaleClaim.json'
import presaleClaimM from './mainnet/presaleClaim.json'
import whitelistM from './mainnet/whitelist.json'

type Leafs = Record<Address, Address>
type Amounts = Record<string, string>

const leafsWhitelist = (IS_TESTNET ? leafsWhitelistT : leafsWhitelistM) as Leafs
const leafsPresaleClaim = (IS_TESTNET ? leafsPresaleClaimT : leafsPresaleClaimM) as Leafs
const presaleClaim = (IS_TESTNET ? presaleClaimT : presaleClaimM) as Amounts
const whitelist = (IS_TESTNET ? whitelistT : whitelistM) as Amounts

export { leafsWhitelist, leafsPresaleClaim, presaleClaim, whitelist }
