import { useState } from 'react'

const STORAGE_KEY = 'consenso-youtube'

function readConsent() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'si'
  } catch {
    return false // fallback: localStorage può essere bloccato dal browser
  }
}

export function useVideoConsent() {
  const [hasVideoConsent, setState] = useState(readConsent)

  function setHasVideoConsent(isGiven) {
    setState(isGiven)
    try {
      if (isGiven) localStorage.setItem(STORAGE_KEY, 'si')
      else localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Fallback in memoria: la scelta resta valida anche senza localStorage
    }
  }

  return { hasVideoConsent, setHasVideoConsent }
}
