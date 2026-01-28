import { getSaleData, nftContractDataQueryKey } from '@/api/nftSale'
import { getRoot } from '@/blockchain/nftSale/merkleTree'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { getQueryClient } from '@/utils/queryClient'
import NFTSale from '@/components/NFTSale'
import { getPrice } from '@/api/prices'
import { ToastProvider } from '@/components/shared/ToastProvider'

const NftPage = async () => {
  const queryClient = getQueryClient()

  await queryClient.prefetchQuery({
    queryKey: [nftContractDataQueryKey],
    queryFn: getSaleData,
  })

  await queryClient.prefetchQuery({
    queryKey: ['price'],
    queryFn: getPrice,
  })

  if (process.env.NODE_ENV === 'development') {
    console.log({
      wl: getRoot({}),
      public: getRoot({ isClaim: true }),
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
