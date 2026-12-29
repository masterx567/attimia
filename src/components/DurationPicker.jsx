import { useState } from 'react'
import { useSession } from '../hooks/useSession.js'
import { clampMinutes, isValidMinutes, MAX_MINUTES, MIN_MINUTES, MINUTE_MS } from '../utils/time.js'

const PRESETS = [5, 10, 15, 20, 30]

export function DurationPicker() {
  const { timer, setMinutes } = useSession()
  const [draft, setDraft] = useState(null) // valore temporaneo dell'input: consente valori non ancora validi durante la digitazione
  const minutes = timer.durationMs / MINUTE_MS

  function handleChange(event) {
    setDraft(event.target.value)
    const value = Number(event.target.value)
    if (isValidMinutes(value)) setMinutes(value)
  }

  function handleBlur() {
    if (draft) setMinutes(clampMinutes(Number(draft)))
    setDraft(null)
  }

  return (
    <fieldset className="duration">
      <legend>Durata in minuti</legend>
      {PRESETS.map((preset) => (
        <button key={preset} type="button" className="chip" aria-pressed={preset === minutes} onClick={() => setMinutes(preset)}>
          {preset}
        </button>
      ))}
      <label className="custom-minutes">
        Altra durata
        <input
          type="number"
          inputMode="numeric"
          min={MIN_MINUTES}
          max={MAX_MINUTES}
          value={draft ?? minutes}
          onChange={handleChange}
          onBlur={handleBlur}
          onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
        />
      </label>
    </fieldset>
  )
}
