import { getSaleData, nftContractDataQueryKey, getPrice } from '@/api/fetchers'
import { getRoot } from '@/blockchain/nftSale/merkleTree'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { getQueryClient } from '@/utils/queryClient'
import NFTSale from '@/components/NFTSale'
import { ToastProvider } from '@/components/shared/ToastProvider'

const NftPage = async () => {
  const queryClient = getQueryClient()

  await queryClient.prefetchQuery({
    queryKey: [nftContractDataQueryKey],
    queryFn: getSaleData,
    staleTime: 10_000,
  })

  await queryClient.prefetchQuery({
    queryKey: ['price'],
    queryFn: getPrice,
    staleTime: 10_000,
  })

  if (process.env.NODE_ENV === 'development') {
    console.log({
      wl: getRoot({}),
      presale: getRoot({ isClaim: true }),
    })
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NFTSale />
      <ToastProvider />
    </HydrationBoundary>
  )
}

export default NftPage
