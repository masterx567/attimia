import axios from 'axios'
import { useEffect, useState } from 'react'

export function useTechniques() {
  const [state, setState] = useState({ techniques: [], status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    axios
      .get(`${import.meta.env.BASE_URL}data/techniques.json`, { signal: controller.signal })
      .then(({ data }) => setState({ techniques: data, status: 'ready' }))
      .catch((error) => {
        if (!axios.isCancel(error)) setState({ techniques: [], status: 'error' })
      })
    return () => controller.abort()
  }, [])

  return state
}
