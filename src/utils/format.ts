import type { Address } from 'viem'

export const formatWalletAddress = (address: Address) => {
  if (!address) return ''

  if (typeof address === 'string') {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }
}

export const formatTokenBalance = (balance: number): string => {
  return balance.toLocaleString('en-US', {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  })
}

export const formatCurrency = (
  amount: number,
  currency: string = 'USD',
  options: Intl.NumberFormatOptions = {}
) => {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
    ...options,
  })
}

// Функция для форматирования чисел в сокращенный формат (1k, 1m, 1b)
export const formatCompactNumber = (num: number): string => {
  if (num >= 1_000_000_000) {
    const billions = num / 1_000_000_000
    return `${billions % 1 === 0 ? billions.toFixed(0) : billions.toFixed(1)}b`
  }
  if (num >= 1_000_000) {
    const millions = num / 1_000_000
    return `${millions % 1 === 0 ? millions.toFixed(0) : millions.toFixed(1)}m`
  }
  if (num >= 1_000) {
    const thousands = num / 1_000
    return `${thousands % 1 === 0 ? thousands.toFixed(0) : thousands.toFixed(1)}k`
  }
  return num.toString()
}

export const formatXP = (xp: number) => {
  return xp.toLocaleString() + ' XP'
}

export const formatUnixTimestamp = (unixTimestamp: number): string => {
  const date = new Date(unixTimestamp * 1000)

  const dateOptions: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }

  const timeOptions: Intl.DateTimeFormatOptions = {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }

  const datePart = date.toLocaleDateString('en-US', dateOptions)
  const timePart = date.toLocaleTimeString('en-US', timeOptions)

  return `${datePart} / ${timePart}`
}

type RelativeTimeInput = Date | number | string

export const formatRelativeTime = (input: RelativeTimeInput): string => {
  const date =
    input instanceof Date
      ? input
      : typeof input === 'number'
        ? new Date(input)
        : new Date(input)

  if (Number.isNaN(date.getTime())) {
    return ''
  }

  const diffSeconds = Math.floor((Date.now() - date.getTime()) / 1000)
  const elapsed = Math.max(diffSeconds, 0)

  if (elapsed < 60) {
    return `${elapsed}s ago`
  }

  const minutes = Math.floor(elapsed / 60)
  if (minutes < 60) {
    return `${minutes}m ago`
  }

  const hours = Math.floor(minutes / 60)
  if (hours < 24) {
    return `${hours}h ago`
  }

  const days = Math.floor(hours / 24)
  if (days < 7) {
    return `${days}d ago`
  }

  const weeks = Math.floor(days / 7)
  if (weeks < 52) {
    return `${weeks}w ago`
  }

  const years = Math.floor(days / 365)
  return `${years}y ago`
}

export const formatTokenAmount = (amount: number, threshold: number = 0.01): string => {
  if (amount > 0 && amount < threshold) {
    return `< ${threshold}`
  }

  return amount.toLocaleString('en-US', {
    notation: 'compact',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export const formatCountdown = (unixTimestamp: number, timestampNow: number): string => {
  // Unix timestamp в секундах, конвертируем в миллисекунды
  const targetDate = unixTimestamp * 1000
  const difference = targetDate - timestampNow

  if (difference <= 0) {
    return '0D 0H 0M 0S'
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24))
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((difference / (1000 * 60)) % 60)
  const seconds = Math.floor((difference / 1000) % 60)

  return `${days}D ${hours}H ${minutes}M ${seconds}S`
}
