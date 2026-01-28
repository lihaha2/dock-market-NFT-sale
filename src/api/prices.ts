import { useQuery } from '@tanstack/react-query'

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

export const usePrice = () =>
  useQuery({
    queryKey: ['price'],
    queryFn: getPrice,
    refetchInterval: false,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
  })
