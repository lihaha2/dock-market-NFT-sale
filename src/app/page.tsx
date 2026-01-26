import { getNftContractData, nftContractDataQueryKey } from '@/api/nftSale'
import { getRoot } from '@/blockchain/nftSale/merkleTree'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { getQueryClient } from '@/utils/queryClient'
import NFTSale from '@/components/NFTSale'

const NftPage = async () => {
  const queryClient = getQueryClient()

  await queryClient.prefetchQuery({
    queryKey: [nftContractDataQueryKey],
    queryFn: getNftContractData,
  })

  process.env.NODE_ENV === 'development' &&
    console.log({
      wl: getRoot({}),
      public: getRoot({ isClaim: true }),
      refund: getRoot({ isRefund: true }),
    })

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NFTSale />
    </HydrationBoundary>
  )
}

export default NftPage
