'use client'
import { useState } from 'react'

const BADGES = [
  { icon: '⭐', label: 'Reading Star', bg: '#FFF9C4', border: '#FFC107' },
  { icon: '📚', label: 'Word Master',  bg: '#E3F2FD', border: '#1E88E5' },
  { icon: '🎵', label: 'Phonics Pro',  bg: '#EDE7F6', border: '#7E57C2' },
]

export default function RewardsPanel({ onClaimReward }) {
  const [btnText, setBtnText] = useState('🎁 CLAIM REWARD')

  function handleClaim() {
    onClaimReward?.()
    setBtnText('✅ Claimed!')
    setTimeout(() => setBtnText('🎁 CLAIM REWARD'), 3000)
  }

  return (
    <div style={{
      gridColumn: 3, gridRow: 1,
      background: 'var(--card)', borderRadius: 'var(--r)', boxShadow: 'var(--shadow)', overflow: 'hidden',
    }}>
      <div style={{
        background: 'linear-gradient(90deg,#512DA8,#7E57C2)',
        padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{ fontSize: 18 }}>🏆</span>
        <h3 style={{ fontFamily: "'Fredoka One', cursive", color: '#fff', fontSize: 16 }}>
          REWARDS
        </h3>
      </div>
      <div style={{ padding: '12px 14px' }}>
        {/* Trophy */}
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          padding: 8, background: 'linear-gradient(180deg,#EDE7F6,#D1C4E9)',
          borderRadius: 12, marginBottom: 10,
        }}>
          <div style={{ fontSize: 56, animation: 'pulse 2s ease-in-out infinite' }}>🏆</div>
          <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 13, color: 'var(--purple-dark)' }}>
            Weekly Champion
          </div>
          <div style={{ fontSize: 11, color: '#666', fontWeight: 700 }}>3 more quests to earn!</div>
        </div>

        {/* Badges */}
        <div style={{ display: 'flex', justifyContent: 'space-around', margin: '8px 0' }}>
          {BADGES.map(b => (
            <div key={b.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: b.bg, border: `2px solid ${b.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, boxShadow: '0 3px 10px rgba(0,0,0,0.15)',
              }}>{b.icon}</div>
              <div style={{ fontSize: 9, fontWeight: 800, color: '#666', textAlign: 'center', maxWidth: 52 }}>
                {b.label}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => alert('🏅 You have earned:\n⭐ Reading Star\n📚 Word Master\n🎵 Phonics Pro\n\nKeep reading to unlock more!')}
          style={{
            width: '100%', padding: 8,
            background: 'var(--yellow)', color: 'var(--navy)',
            border: 'none', borderRadius: 10,
            fontFamily: "'Fredoka One', cursive", fontSize: 14, cursor: 'pointer',
            transition: 'transform .15s',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'none'}
        >
          🏅 VIEW ALL BADGES
        </button>
      </div>
    </div>
  )
}
