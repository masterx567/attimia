import { useEffect } from 'react'

// Screen Wake Lock API: evita la sospensione della pagina durante la sessione
export function useWakeLock(isEnabled) {
  useEffect(() => {
    if (!isEnabled || !navigator.wakeLock) return
    let lock
    let isCancelled = false

    async function requestLock() {
      if (document.visibilityState !== 'visible') return
      try {
        lock = await navigator.wakeLock.request('screen')
        if (isCancelled) lock.release()
      } catch {
        // Errore non bloccante: il timer non dipende dal wake lock
      }
    }

    requestLock()
    // Nuova richiesta al ritorno in primo piano: il browser rilascia il lock quando la pagina è nascosta
    document.addEventListener('visibilitychange', requestLock)
    return () => {
      isCancelled = true
      document.removeEventListener('visibilitychange', requestLock)
      lock?.release()
    }
  }, [isEnabled])
}
