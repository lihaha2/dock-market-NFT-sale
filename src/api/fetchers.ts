import { config, networks } from '@/blockchain/config'
import { nftSaleContract } from '@/blockchain/nftSale/contract'
import { type Chain } from 'viem'
import { readContract } from 'wagmi/actions'

export const nftContractDataQueryKey = 'nftContractData'

export const getSaleData = async () => {
  const data = await readContract(config, {
    ...nftSaleContract,
    chainId: (networks[0] as Chain).id,
    functionName: 'getSaleData',
  })

  return data
}

interface PriceResponse {
  coin_id: string
  coin_symbol: string
  coin_name: string
  history: {
    timestamp: string // ISO 8601
    price: number
  }[]
}

export const getPrice = async () => {
  const response = await fetch(
    'https://app.xyber.inc/api/prices/history/ethereum?hours=1&interval_minutes=60'
  )

  if (!response.ok) {
    console.error('Failed to fetch price', response.statusText)
    return 0
  }

  const data: PriceResponse = await response.json()

  const history = data.history
  return history[history.length - 1].price
}
