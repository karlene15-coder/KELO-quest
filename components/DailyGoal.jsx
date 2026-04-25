'use client'
import { useState, useEffect } from 'react'

const GOAL_MINUTES = 15

export default function DailyGoal({ onClaim, onConfetti }) {
  const [seconds, setSeconds] = useState(10 * 60 + 32) // demo: start at 10:32
  const [claimed, setClaimed]  = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(s => Math.min(s + 1, GOAL_MINUTES * 60))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const minutes = Math.floor(seconds / 60)
  const secs    = seconds % 60
  const pct     = Math.min((seconds / (GOAL_MINUTES * 60)) * 100, 100)

  // SVG circle timer
  const radius = 35
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference

  async function handleClaim() {
    await onClaim?.()
    onConfetti?.()
    setClaimed(true)
    setTimeout(() => setClaimed(false), 3000)
  }

  return (
    <div style={{
      gridColumn: 2, gridRow: 2,
      background: 'var(--card)', borderRadius: 'var(--r)', boxShadow: 'var(--shadow)', overflow: 'hidden',
    }}>
      <div style={{
        background: 'linear-gradient(90deg,#BF360C,#FF5722)',
        padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{ fontSize: 18 }}>🎯</span>
        <h3 style={{ fontFamily: "'Fredoka One', cursive", color: '#fff', fontSize: 16 }}>
          DAILY GOAL
        </h3>
      </div>
      <div style={{ padding: '12px 14px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: 'var(--navy)', textAlign: 'center' }}>
            Read for<br />15 minutes today!
          </div>

          {/* Circular timer */}
          <div style={{ position: 'relative', width: 90, height: 90 }}>
            <svg width="90" height="90" viewBox="0 0 90 90" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="45" cy="45" r={radius} fill="none" stroke="#F3E5F5" strokeWidth="8" />
              <circle
                cx="45" cy="45" r={radius} fill="none"
                stroke="var(--orange)" strokeWidth="8" strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{ transition: 'stroke-dashoffset 1s linear' }}
              />
            </svg>
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 22, color: 'var(--navy)', lineHeight: 1 }}>
                {minutes}:{secs < 10 ? '0' : ''}{secs}
              </div>
              <div style={{ fontSize: 10, color: '#888', fontWeight: 700 }}>min</div>
            </div>
          </div>

          {/* Linear bar */}
          <div style={{ width: '100%' }}>
            <div style={{ height: 12, background: '#E8F5E9', borderRadius: 6, overflow: 'hidden' }}>
              <div style={{
                height: '100%', borderRadius: 6,
                background: 'linear-gradient(90deg,var(--green),#00E676)',
                width: `${pct}%`, transition: 'width 1s linear',
              }} />
            </div>
            <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--green-dark)', textAlign: 'right', marginTop: 2 }}>
              {minutes} / {GOAL_MINUTES} min
            </div>
          </div>

          <button
            onClick={handleClaim}
            style={{
              width: '100%', padding: 10,
              background: claimed
                ? 'linear-gradient(135deg,var(--green),#00C853)'
                : 'linear-gradient(135deg,var(--red),#FF5722)',
              color: '#fff', border: 'none', borderRadius: 10,
              fontFamily: "'Fredoka One', cursive", fontSize: 15, cursor: 'pointer',
              boxShadow: '0 3px 10px rgba(229,57,53,0.4)', transition: 'transform .15s',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'none'}
          >
            {claimed ? '✅ Claimed!' : '🎁 CLAIM REWARD'}
          </button>
        </div>
      </div>
    </div>
  )
}
