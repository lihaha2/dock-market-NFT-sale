import { ContentCardVariant } from '@/components/shared/types'

// variants by sale stages: preparing, whitelist, public, claim
export const CONTENT_CARD_VARIANTS: Record<
  string,
  { variant: ContentCardVariant; title?: string; description?: string; timer?: boolean }
>[] = [
  {
    login: {
      variant: 'login',
      title: 'LOG IN TO Check whitelist status',
      description: 'Connect your wallet to verify your Whitelist status.',
    },
    success: {
      variant: 'success',
      title: 'Eligibility Verified',
      description: 'You’re Whitelisted! Come back in 23:59:59.',
      timer: true,
    },
    presaleSuccess: {
      variant: 'success',
      title: 'PRESALE ALLOCATION FOUND',
      description: 'Come back to Claim your NFT after Sale is over.',
    },
    ban: {
      variant: 'ban',
      title: 'Not Eligible for whitelist',
      description: 'But you can participate in public round in [timer].',
      timer: true,
    },
  },
  {
    login: {
      variant: 'login',
      title: 'LOG IN TO PARTICIPATE',
      description: 'Connect your wallet to verify your Whitelist status.',
    },
    default: {
      variant: 'default',
    },
    presaleSuccess: {
      variant: 'success',
      title: 'PRESALE ALLOCATION FOUND',
      description: 'Come back to Claim your NFT after Sale is over.',
    },
    ban: {
      variant: 'ban',
      title: 'Not Eligible for whitelist',
      description: 'But you can participate in public round in [timer].',
      timer: true,
    },
  },
  {
    login: {
      variant: 'login',
      title: 'LOG IN TO PARTICIPATE',
      description: 'Connect your wallet to reserve your Dock Prime Membership.',
    },
    success: {
      variant: 'success',
      title: '[nft] NFTs RESERVED',
      description: 'Come back to claim your NFTs after sale ends.',
    },
    presaleSuccess: {
      variant: 'success',
      title: 'DOCK PRIME MEMBERSHIP RESERVED',
      description: 'Come back to claim your NFT after sale ends.',
    },
    default: {
      variant: 'default',
    },
  },
  {
    login: {
      variant: 'login',
      title: 'LOG IN TO Claim',
      description: 'Connect your wallet to claim your Dock Prime Membership.',
    },
    success: {
      variant: 'success',
      title: '[nft] NFTs RESERVED',
      description: 'You can claim it now.',
    },
    presaleSuccess: {
      variant: 'success',
      title: 'DOCK PRIME MEMBERSHIP RESERVED',
      description: 'Come back to claim your NFT after sale ends.',
    },
    claimed: {
      variant: 'success',
      title: '[nft] NFTs CLAIMED',
      description: 'Welcome to the Dock Markets!',
    },
    ban: {
      variant: 'ban',
      title: 'You Haven’t participated in sale',
      description: 'Stay tuned for further activities.',
    },
  },
]
