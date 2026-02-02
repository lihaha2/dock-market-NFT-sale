import useContractState from './useContractState'
import useNowTime from './useNowTime'
import { useEffect } from 'react'

const useUpdateState = () => {
  const { whitelistStart, whitelistEnd, refetch } = useContractState()
  const now = useNowTime()
  const isWhitelistStarted = now >= whitelistStart
  const isWhitelistEnded = now >= whitelistEnd

  useEffect(() => {
    if (isWhitelistStarted || isWhitelistEnded) {
      refetch()
    }
  }, [isWhitelistStarted, isWhitelistEnded, refetch])
}

export default useUpdateState
