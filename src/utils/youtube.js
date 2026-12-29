const TIMEOUT_MS = 15_000
const UNSTARTED = -1
let api

function loadApi() {
  api ??= new Promise((resolve, reject) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT)
    const script = document.createElement('script')
    script.src = 'https://www.youtube.com/iframe_api'
    script.onerror = () => {
      api = null
      reject(new Error('YouTube API not reachable'))
    }
    document.head.append(script)
  })
  return api
}

// Stato del contenuto: durante gli annunci l'API segnala PLAYING con la posizione dell'annuncio, non del video
export function getContentState(player, state = player.getPlayerState()) {
  const isAd = player.playerInfo?.progressState?.allowSeeking === false
  return isAd ? UNSTARTED : state
}

// YouTube IFrame API: player ufficiale, nel rispetto dei termini di servizio
export function createPlayer(container, { videoId, startSeconds, onReady, onStateChange, onError }) {
  let player
  let isDestroyed = false
  const timeout = setTimeout(onError, TIMEOUT_MS)

  loadApi().then((YT) => {
    if (isDestroyed) return
    const target = container.appendChild(document.createElement('div'))
    player = new YT.Player(target, {
      host: 'https://www.youtube-nocookie.com',
      videoId,
      playerVars: { start: startSeconds, playsinline: 1, rel: 0 },
      events: {
        onReady: () => {
          clearTimeout(timeout)
          onReady(player)
        },
        onStateChange: ({ data }) => onStateChange(getContentState(player, data), player.getCurrentTime()),
        onError,
      },
    })
  }, onError)

  return () => {
    isDestroyed = true
    clearTimeout(timeout)
    player?.destroy()
    container.replaceChildren()
  }
}
