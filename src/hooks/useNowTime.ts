'use client'
import { useEffect, useState } from 'react'

const useNowTime = () => {
  // controlled error for hydration issue
  const [now, setNow] = useState(+new Date())

  useEffect(() => {
    const i = setInterval(() => setNow(+new Date()), 1000)

    return () => {
      clearInterval(i)
    }
  }, [])

  return now
}

export default useNowTime
