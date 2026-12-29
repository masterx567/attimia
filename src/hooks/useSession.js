import { useContext } from 'react'
import { SessionContext } from '../store/SessionContext.js'

export function useSession() {
  return useContext(SessionContext)
}
