'use client'
const ISLANDS = [
  {
    id: 1, name: 'Phonics\nIsland', emoji: '🏝️', prog: '12 / 26 lessons',
    gradient: 'linear-gradient(135deg,#2E7D32,#66BB6A)',
    numBg: '#4CAF50', nameBg: '#2E7D32',
    style: { left: 30, bottom: 80 }, size: 80, locked: false,
  },
  {
    id: 2, name: 'Word Power\nForest', emoji: '🌳', prog: '4 / 30 lessons',
    gradient: 'linear-gradient(135deg,#F57F17,#FFC107)',
    numBg: '#F57F17', nameBg: '#F57F17',
    style: { left: '50%', transform: 'translateX(-50%)', bottom: 40 }, size: 72, locked: false,
  },
  {
    id: 3, name: 'Storyland', emoji: '📚', prog: 'Locked',
    gradient: 'linear-gradient(135deg,#512DA8,#9575CD)',
    numBg: '#7E57C2', nameBg: '#512DA8',
    style: { right: 30, bottom: 90 }, size: 68, locked: true, opacity: 0.7,
  },
]

export default function QuestMap() {
  function selectIsland(island) {
    if (island.locked) {
      alert('🔒 Storyland is locked!\nComplete Word Power Forest (30 lessons) to unlock it!')
    } else {
      alert(`📍 Selected: ${island.name.replace('\n', ' ')}\nKeep completing quests to level up!`)
    }
  }

  return (
    <div style={{
      gridColumn: 1, gridRow: '1 / 3',
      background: 'var(--card)', borderRadius: 'var(--r)', boxShadow: 'var(--shadow)', overflow: 'hidden',
    }}>
      {/* Card header */}
      <div style={{
        background: 'linear-gradient(90deg,#4527A0,#7E57C2)',
        padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{ fontSize: 18 }}>🗺️</span>
        <h3 style={{ fontFamily: "'Fredoka One', cursive", color: '#fff', fontSize: 18, letterSpacing: 0.5 }}>
          QUEST MAP
        </h3>
      </div>

      {/* Map canvas */}
      <div style={{
        background: 'linear-gradient(135deg,#E3F2FD 0%,#B3E5FC 40%,#81D4FA 100%)',
        minHeight: 320, position: 'relative', overflow: 'hidden',
      }}>
        {/* Water overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg,#81D4FA 0%,#29B6F6 50%,#0288D1 100%)',
          opacity: 0.4,
        }} />

        {/* Compass */}
        <div style={{
          position: 'absolute', top: 12, right: 12,
          width: 36, height: 36, background: '#fff', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20, boxShadow: 'var(--shadow-sm)', zIndex: 2,
        }}>🧭</div>

        {/* Decorative trees */}
        {[{ top: 20, left: 20 }, { top: 40, left: 140 }, { top: 15, right: 60 }].map((pos, i) => (
          <div key={i} style={{ position: 'absolute', fontSize: 24, zIndex: 1, ...pos }}>🌴</div>
        ))}

        {/* Islands */}
        {ISLANDS.map(island => (
          <div
            key={island.id}
            onClick={() => selectIsland(island)}
            style={{
              position: 'absolute', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 4, cursor: 'pointer', zIndex: 2,
              transition: 'transform .2s', opacity: island.opacity ?? 1,
              ...island.style,
            }}
            onMouseEnter={e => e.currentTarget.style.transform = (island.style.transform ?? '') + ' scale(1.08)'}
            onMouseLeave={e => e.currentTarget.style.transform = island.style.transform ?? ''}
          >
            <div style={{
              width: island.size, height: island.size,
              borderRadius: '50%', background: island.gradient,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: island.size * 0.4, boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
              position: 'relative',
            }}>
              {island.emoji}
              {/* Number badge */}
              <div style={{
                position: 'absolute', top: -6, left: -6,
                width: 22, height: 22, borderRadius: '50%',
                background: island.numBg, color: '#fff',
                fontSize: 12, fontWeight: 900,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
              }}>{island.id}</div>
              {/* Lock icon */}
              {island.locked && (
                <div style={{
                  position: 'absolute', bottom: -4, right: -4,
                  background: 'var(--navy)', borderRadius: '50%',
                  width: 20, height: 20, fontSize: 11,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>🔒</div>
              )}
            </div>
            <div style={{
              background: island.nameBg, color: '#fff',
              fontSize: 11, fontWeight: 900, textAlign: 'center',
              padding: '3px 8px', borderRadius: 8, lineHeight: 1.2, whiteSpace: 'pre',
            }}>{island.name}</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.9)' }}>
              {island.prog}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
