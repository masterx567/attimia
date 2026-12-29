import { useSession } from '../hooks/useSession.js'
import { SOUNDS } from '../utils/audio.js'

export function SoundPicker() {
  const { sound, setSound, volume, setVolume } = useSession()

  return (
    <fieldset className="sounds">
      <legend>Sottofondo, parte con il timer</legend>
      {SOUNDS.map(({ id, label }) => (
        <button key={id} type="button" className="chip" aria-pressed={id === sound} onClick={() => setSound(id)}>
          {label}
        </button>
      ))}
      {sound !== 'silenzio' && (
        <label className="volume">
          Volume
          <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
        </label>
      )}
    </fieldset>
  )
}
