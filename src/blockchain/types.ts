export enum ENetwork {
  ARB = 'ARB',
  BNB = 'BNB',
  ETH = 'ETH',
  SOL = 'SOL',
  BASE = 'BASE',
}

export type KeysENetwork = keyof typeof ENetwork
export type NetworkSlug = 'ETH' | 'ARB' | 'BNB' | 'BASE' | 'SOL' | 'BORPA'

export enum ECoin {
  ARB = 'ARB',
  BNB = 'BNB',
  ETH = 'ETH',
  SOL = 'SOL',
  WIF = 'WIF',
  AERO = 'AERO',
  BASE = 'BASE',
  PEPE = 'PEPE',
  USDC = 'USDC',
  USDT = 'USDT',
  WSOL = 'WSOL',
  USDbC = 'USDbC',
  USDCe = 'USDCe',
  FLOKI = 'FLOKI',
  BORPA = 'BORPA',
  XBORPA = 'XBORPA',
  PENDLE = 'PENDLE',
}

export enum ETransactionStatusETH {
  SUCCESS = 'success',
  REVERTED = 'reverted',
}

export type SplPoolToken = 'SOL' | 'USDT' | 'USDC'

export type SplTokenPoolData = {
  baseMint: string
  poolId: string
}
