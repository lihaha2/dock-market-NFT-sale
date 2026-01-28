'use client'

import { ToastContainer } from 'react-toastify'

export function ToastProvider() {
  return (
    <ToastContainer
      position='bottom-left'
      autoClose={3000}
      hideProgressBar={true}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme='dark'
      closeButton={false}
    />
  )
}
