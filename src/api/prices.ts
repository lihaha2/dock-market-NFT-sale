import { useQuery } from '@tanstack/react-query'
import { getPrice } from './fetchers'

export const usePrice = () =>
  useQuery({
    queryKey: ['price'],
    queryFn: getPrice,
    refetchInterval: false,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
  })
