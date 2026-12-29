import { useEffect, useRef } from 'react'
import { playAmbient } from '../utils/audio.js'

export function useAmbientSound(sound, volume, isPlaying) {
  const ambient = useRef(null)
  const latestVolume = useRef(volume)

  useEffect(() => {
    latestVolume.current = volume
    ambient.current?.setVolume(volume)
  }, [volume])

  useEffect(() => {
    if (!isPlaying || sound === 'silenzio') return
    ambient.current = playAmbient(sound, latestVolume.current)
    return () => {
      ambient.current.stop()
      ambient.current = null
    }
  }, [sound, isPlaying])
}
