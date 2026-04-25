export default function TodaysQuest({ questProgress, onStart }) {
  const pct = (questProgress / 5) * 100

  return (
    <div style={{
      gridColumn: 2, gridRow: 1,
      background: 'var(--card)', borderRadius: 'var(--r)', boxShadow: 'var(--shadow)', overflow: 'hidden',
    }}>
      <div style={{
        background: 'linear-gradient(90deg,#2E7D32,#4CAF50)',
        padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{ fontSize: 18 }}>📖</span>
        <h3 style={{ fontFamily: "'Fredoka One', cursive", color: '#fff', fontSize: 16 }}>
          TODAY'S QUEST
        </h3>
      </div>
      <div style={{ padding: '12px 14px' }}>

        {/* Letter display */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, padding: '12px 0' }}>
          <div style={{
            fontFamily: "'Fredoka One', cursive", fontSize: 64, color: 'var(--green)',
            lineHeight: 1, filter: 'drop-shadow(0 4px 0 #C8E6C9)',
          }}>A</div>
          <span style={{ fontSize: 48 }}>🍎</span>
        </div>

        {/* Step chips */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
          {['🔊 Say It', '✏️ Trace It', '🔍 Find It'].map(s => (
            <div key={s} style={{
              background: 'var(--purple-light)', color: 'var(--purple-dark)',
              fontSize: 11, fontWeight: 800, padding: '4px 10px', borderRadius: 10,
            }}>{s}</div>
          ))}
        </div>

        {/* Progress bar */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, color: '#666', marginBottom: 4 }}>
            <span>Quest Progress</span>
            <span>{questProgress} / 5</span>
          </div>
          <div style={{ height: 10, background: '#E8EAF6', borderRadius: 5, overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: 5, transition: 'width .5s',
              background: 'linear-gradient(90deg,var(--purple),var(--blue))',
              width: `${pct}%`,
            }} />
          </div>
        </div>

        {/* Start button */}
        <button
          onClick={onStart}
          style={{
            width: '100%', padding: 12,
            background: 'linear-gradient(135deg,var(--green),#00C853)',
            color: '#fff', border: 'none', borderRadius: 12,
            fontFamily: "'Fredoka One', cursive", fontSize: 18, letterSpacing: 1,
            cursor: 'pointer', boxShadow: '0 4px 12px rgba(76,175,80,0.4)',
            transition: 'transform .15s',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'none'}
        >
          🚀 START QUEST
        </button>
      </div>
    </div>
  )
}
