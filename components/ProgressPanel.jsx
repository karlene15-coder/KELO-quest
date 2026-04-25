const SKILLS = [
  { label: 'Phonics',     pct: 60, gradient: 'linear-gradient(90deg,var(--purple),#AB47BC)', bg: '#F3E5F5' },
  { label: 'Sight Words', pct: 40, gradient: 'linear-gradient(90deg,var(--blue),#42A5F5)',   bg: '#E3F2FD' },
  { label: 'Reading',     pct: 25, gradient: 'linear-gradient(90deg,var(--green),#66BB6A)',  bg: '#E8F5E9' },
]

export default function ProgressPanel({ stats }) {
  return (
    <div style={{
      gridColumn: 3, gridRow: 2,
      background: 'var(--card)', borderRadius: 'var(--r)',
      boxShadow: 'var(--shadow)', padding: 12,
    }}>
      <div style={{
        fontFamily: "'Fredoka One', cursive", fontSize: 14,
        color: 'var(--purple)', marginBottom: 10,
      }}>
        📈 MY PROGRESS
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {SKILLS.map(s => (
          <div key={s.label}>
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              fontSize: 11, fontWeight: 800, color: '#666', marginBottom: 3,
            }}>
              <span>{s.label}</span><span>{s.pct}%</span>
            </div>
            <div style={{ height: 8, background: s.bg, borderRadius: 4, overflow: 'hidden' }}>
              <div style={{
                height: '100%', width: `${s.pct}%`,
                background: s.gradient, borderRadius: 4,
              }} />
            </div>
          </div>
        ))}

        {/* Streak callout */}
        <div style={{
          marginTop: 6, padding: 8,
          background: 'linear-gradient(135deg,#FFF9C4,#FFF3CD)',
          borderRadius: 10, border: '1px solid #FFC107', textAlign: 'center',
        }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--navy)' }}>
            🔥 {stats?.streak ?? 7}-Day Streak!
          </div>
          <div style={{ fontSize: 10, color: '#888' }}>
            Keep it up! One more day = bonus coins
          </div>
        </div>
      </div>
    </div>
  )
}
