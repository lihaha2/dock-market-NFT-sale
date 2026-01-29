import useContractState from './useContractState'
import useNowTime from './useNowTime'
import { useEffect } from 'react'

const useUpdateState = () => {
  const { whitelistStart, whitelistEnd, refetch } = useContractState()
  const now = useNowTime()
  const isWhitelistActive = now >= whitelistStart && now <= whitelistEnd

  useEffect(() => {
    if (isWhitelistActive) {
      refetch()
    }
  }, [isWhitelistActive, refetch])
}

export default useUpdateState
