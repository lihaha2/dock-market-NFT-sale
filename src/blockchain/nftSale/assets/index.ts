import { IS_TESTNET } from '@/config'
import type { Address } from 'viem'
// testnet
import leafsWhitelistT from './testnet/leafsWhitelist.json'
import leafsPublicT from './testnet/leafsPublic.json'
import leafsRefundT from './testnet/leafsRefund.json'
import publicClaimT from './testnet/publicClaim.json'
import refundsT from './testnet/refunds.json'
import whitelistT from './testnet/whitelist.json'
// mainnet
import leafsWhitelistM from './mainnet/leafsWhitelist.json'
import leafsPublicM from './mainnet/leafsPublic.json'
import leafsRefundM from './mainnet/leafsRefund.json'
import publicClaimM from './mainnet/publicClaim.json'
import refundsM from './mainnet/refunds.json'
import whitelistM from './mainnet/whitelist.json'

type Leafs = Record<Address, Address>
type Amounts = Record<Address, string>

const leafsWhitelist = (IS_TESTNET ? leafsWhitelistT : leafsWhitelistM) as Leafs
const leafsPublic = (IS_TESTNET ? leafsPublicT : leafsPublicM) as Leafs
const leafsRefund = (IS_TESTNET ? leafsRefundT : leafsRefundM) as Leafs
const publicClaim = (IS_TESTNET ? publicClaimT : publicClaimM) as Amounts
const refunds = (IS_TESTNET ? refundsT : refundsM) as Amounts
const whitelist = IS_TESTNET ? whitelistT : whitelistM

export { leafsWhitelist, leafsPublic, leafsRefund, publicClaim, refunds, whitelist }
