export const getCountdown = (ms: number) => {
  const totalSeconds = Math.max(Math.floor(ms / 1000), 0)
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0')
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0')
  const seconds = String(totalSeconds % 60).padStart(2, '0')
  return { hours, minutes, seconds }
}

export const formatCountdown = (ms: number) => {
  const { hours, minutes, seconds } = getCountdown(ms)
  return `${hours}:${minutes}:${seconds}`
}
