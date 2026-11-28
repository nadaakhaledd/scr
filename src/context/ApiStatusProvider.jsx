import { useEffect, useState } from 'react'
import { checkApiHealth } from '../services/predict'
import { ApiStatusContext } from './api-status'

export function ApiStatusProvider({ children }) {
  const [status, setStatus] = useState('checking')

  async function refresh() {
    setStatus('checking')
    const online = await checkApiHealth()
    setStatus(online ? 'online' : 'offline')
  }

  useEffect(() => {
    let cancelled = false
    checkApiHealth().then((online) => {
      if (!cancelled) setStatus(online ? 'online' : 'offline')
    })
    return () => {
      cancelled = true
    }
  }, [])

  return <ApiStatusContext.Provider value={{ status, refresh }}>{children}</ApiStatusContext.Provider>
}
