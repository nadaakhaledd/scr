import { useContext } from 'react'
import { ApiStatusContext } from '../context/api-status'

export function useApiStatus() {
  const value = useContext(ApiStatusContext)
  if (!value) {
    throw new Error('useApiStatus must be used within ApiStatusProvider')
  }
  return value
}
