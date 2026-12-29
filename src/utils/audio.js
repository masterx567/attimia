// Suoni generati con Web Audio API: nessun file da scaricare e nessuna licenza
let context
let noise

export const SOUNDS = [
  { id: 'silenzio', label: 'Silenzio' },
  { id: 'pioggia', label: 'Pioggia', filter: 'highpass', frequency: 1400, level: 0.12 },
  { id: 'mare', label: 'Mare', filter: 'lowpass', frequency: 480, level: 0.5, swell: { rate: 0.1, gain: 0.35 } },
  { id: 'vento', label: 'Vento', filter: 'bandpass', frequency: 420, level: 0.5, swell: { rate: 0.07, pitch: 200 } },
]

// Da chiamare su evento utente: i browser bloccano l'audio automatico
export function unlockAudio() {
  context ??= new AudioContext()
  context.resume()
}

function getNoise() {
  if (!noise) {
    noise = context.createBuffer(1, context.sampleRate * 10, context.sampleRate)
    const samples = noise.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  }
  return noise
}

export function playAmbient(id, volume) {
  const sound = SOUNDS.find((item) => item.id === id)
  const source = new AudioBufferSourceNode(context, { buffer: getNoise(), loop: true })
  const filter = new BiquadFilterNode(context, { type: sound.filter, frequency: sound.frequency })
  const level = new GainNode(context, { gain: sound.level })
  const output = new GainNode(context, { gain: 0 })
  source.connect(filter).connect(level).connect(output).connect(context.destination)

  const nodes = [source]
  if (sound.swell) {
    const wave = new OscillatorNode(context, { frequency: sound.swell.rate })
    const depth = new GainNode(context, { gain: sound.swell.gain ?? sound.swell.pitch })
    wave.connect(depth).connect(sound.swell.gain ? level.gain : filter.frequency)
    nodes.push(wave)
  }
  nodes.forEach((node) => node.start())

  const setVolume = (value) => output.gain.setTargetAtTime(value, context.currentTime, 0.3)
  setVolume(volume)

  return {
    setVolume,
    stop() {
      setVolume(0)
      nodes.forEach((node) => node.stop(context.currentTime + 2))
    },
  }
}

function ringBell(startAt) {
  return [396, 792, 1190].map((frequency, index) => {
    const partial = new OscillatorNode(context, { frequency })
    const gain = new GainNode(context, { gain: 0 })
    gain.gain.setValueAtTime(0, startAt)
    gain.gain.linearRampToValueAtTime(0.25 / (index + 1), startAt + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 6 / (index + 1))
    partial.connect(gain).connect(context.destination)
    partial.start(startAt)
    partial.stop(startAt + 6)
    return partial
  })
}

// Pianificazione sul clock audio: più preciso di setTimeout in background
export function scheduleBell(delayMs) {
  const startAt = context.currentTime + delayMs / 1000
  const partials = ringBell(startAt)
  const cancel = () => partials.forEach((partial) => partial.stop())

  return {
    cancel,
    // Recupero del ritardo: il clock audio può partire tardi o fermarsi in standby
    finish() {
      if (startAt - context.currentTime > 0.1) {
        cancel()
        ringBell(context.currentTime)
      }
    },
  }
}
