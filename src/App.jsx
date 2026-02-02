import { useState, useCallback, useRef, useMemo } from 'react'
import './App.css'

const HEARTS_PER_BURST = 24
const BUBBLE_COUNT = 15
const BUBBLE_IMAGES = Array.from(
  { length: 16 },
  (_, i) => `/assets/bubble${i + 1}.png`
)

function randomBetween(min, max) {
  return min + Math.random() * (max - min)
}

function useBubbleConfigs() {
  return useMemo(
    () =>
      Array.from({ length: BUBBLE_COUNT }, (_, i) => ({
        key: `bubble-${i}`,
        left: randomBetween(2, 94),
        delay: randomBetween(0, 12),
        duration: randomBetween(12, 22),
        size: randomBetween(48, 88),
        drift: (Math.random() > 0.5 ? 1 : -1) * randomBetween(40, 100),
        image: BUBBLE_IMAGES[i % BUBBLE_IMAGES.length],
      })),
    []
  )
}

function App() {
  const [beMyValentine, setBeMyValentine] = useState(false)
  const [heartBursts, setHeartBursts] = useState([])
  const burstIdRef = useRef(0)
  const bubbleConfigs = useBubbleConfigs()

  const handleSkyClick = useCallback(
    (e) => {
      if (!beMyValentine) return
      const id = ++burstIdRef.current
      const x = e.clientX
      const y = e.clientY
      setHeartBursts((prev) => [...prev, { id, x, y }])
      setTimeout(() => {
        setHeartBursts((prev) => prev.filter((b) => b.id !== id))
      }, 1400)
    },
    [beMyValentine]
  )

  return (
    <div
      className={`sky ${beMyValentine ? 'celebrate' : ''}`}
      onClick={handleSkyClick}
      role={beMyValentine ? 'button' : undefined}
      tabIndex={beMyValentine ? 0 : undefined}
      onKeyDown={(e) => {
        if (beMyValentine && e.key === 'Enter') {
          handleSkyClick({
            clientX: window.innerWidth / 2,
            clientY: window.innerHeight / 2,
          })
        }
      }}
    >
      <div className="cloud cloud-1" />
      <div className="cloud cloud-2" />
      <div className="cloud cloud-3" />
      <div className="cloud cloud-4" />
      <div className="cloud cloud-5" />

      {beMyValentine &&
        bubbleConfigs.map((b) => (
          <div
            key={b.key}
            className="bubble bubble-photo"
            style={{
              '--delay': `${b.delay}s`,
              '--left': `${b.left}%`,
              '--size': `${b.size}px`,
              '--duration': `${b.duration}s`,
              '--drift': `${b.drift}px`,
            }}
          >
            <img src={b.image} alt="" className="bubble-img" />
          </div>
        ))}

      {heartBursts.map((burst) =>
        Array.from({ length: HEARTS_PER_BURST }, (_, i) => {
          const angle = (Math.PI * 2 * i) / HEARTS_PER_BURST + Math.random() * 0.5
          const dist = 90 + Math.random() * 120
          const dx = Math.cos(angle) * dist
          const dy = Math.sin(angle) * dist
          return (
            <div
              key={`${burst.id}-${i}`}
              className="heart-burst"
              style={{
                left: burst.x,
                top: burst.y,
                '--dx': `${dx}px`,
                '--dy': `${dy}px`,
                '--i': i,
              }}
            >
              ♥
            </div>
          )
        })
      )}

      <main className="card" onClick={(e) => e.stopPropagation()}>
        <h1 className="question">
          Will you be my valentine?
        </h1>
        <button
          className="valentine-btn"
          onClick={() => setBeMyValentine(true)}
        >
          {beMyValentine ? '♥ Yes! ♥' : 'Yes!'}
        </button>
      </main>
    </div>
  )
}

export default App
