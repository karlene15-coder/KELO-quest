'use client'
import { useMemo } from 'react'

const COLORS = ['#FF4444','#FFD700','#4CAF50','#1E88E5','#9C27B0','#FF9800']

export default function Confetti() {
  const pieces = useMemo(() => (
    Array.from({ length: 50 }, (_, i) => ({
      key: i,
      left: Math.random() * 100,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      delay: Math.random(),
      duration: 2 + Math.random(),
      size: 8 + Math.random() * 8,
      circle: Math.random() > 0.5,
    }))
  ), [])

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 2000 }}>
      {pieces.map(p => (
        <div
          key={p.key}
          className="conf-piece"
          style={{
            left: `${p.left}vw`,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            width: p.size,
            height: p.size,
            borderRadius: p.circle ? '50%' : 2,
          }}
        />
      ))}
    </div>
  )
}
