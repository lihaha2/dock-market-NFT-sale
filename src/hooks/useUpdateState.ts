import useContractState from './useContractState'
import useNowTime from './useNowTime'
import { useEffect, useRef } from 'react'

const useUpdateState = () => {
  const { whitelistStart, publicStart, refetch } = useContractState()
  const now = useNowTime()
  const isWhitelistStarted = now > whitelistStart
  const isPublicStarted = now > publicStart

  // Инициализируем текущими значениями, чтобы не срабатывать при монтировании
  const prevWhitelistStarted = useRef(isWhitelistStarted)
  const prevPublicStarted = useRef(isPublicStarted)

  const handleUpdate = () => {
    setTimeout(refetch, 1000)
    setTimeout(refetch, 3000)
    setTimeout(refetch, 5000)
  }

  useEffect(() => {
    // Срабатываем только при переходе с false на true
    if (isWhitelistStarted && !prevWhitelistStarted.current) {
      handleUpdate()
      prevWhitelistStarted.current = true
    }

    if (isPublicStarted && !prevPublicStarted.current) {
      handleUpdate()
      prevPublicStarted.current = true
    }
  }, [isWhitelistStarted, isPublicStarted])
}

export default useUpdateState
