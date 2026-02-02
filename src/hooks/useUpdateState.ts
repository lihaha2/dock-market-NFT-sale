import useContractState from './useContractState'
import useNowTime from './useNowTime'
import { useEffect, useRef } from 'react'

const useUpdateState = () => {
  const { whitelistStart, whitelistEnd, refetch } = useContractState()
  const now = useNowTime()
  const isWhitelistStarted = now >= whitelistStart
  const isWhitelistEnded = now >= whitelistEnd

  // Инициализируем текущими значениями, чтобы не срабатывать при монтировании
  const prevWhitelistStarted = useRef(isWhitelistStarted)
  const prevWhitelistEnded = useRef(isWhitelistEnded)

  const handleUpdate = () => {
    setTimeout(refetch, 1000)
  }

  useEffect(() => {
    // Срабатываем только при переходе с false на true
    if (isWhitelistStarted && !prevWhitelistStarted.current) {
      handleUpdate()
      prevWhitelistStarted.current = true
    }

    if (isWhitelistEnded && !prevWhitelistEnded.current) {
      handleUpdate()
      prevWhitelistEnded.current = true
    }
  }, [isWhitelistStarted, isWhitelistEnded])
}

export default useUpdateState
