export default function UserBar({ stats }) {
  const xpPct = Math.min((stats.xp / 500) * 100, 100)

  return (
    <div style={{
      background: 'linear-gradient(90deg,#1565C0,#1976D2)',
      padding: '10px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap',
    }}>
      {/* Avatar + name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 200 }}>
        <div style={{
          width: 44, height: 44, borderRadius: '50%',
          background: 'linear-gradient(135deg,#FF8F00,#FFC107)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 24, border: '3px solid #FFD700',
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }}>
          {stats.avatar_emoji}
        </div>
        <div>
          <div style={{ color: '#fff', fontWeight: 900, fontSize: 15 }}>{stats.username}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{
              background: 'var(--yellow)', color: 'var(--navy)',
              fontSize: 11, fontWeight: 900, padding: '2px 8px', borderRadius: 10,
            }}>Level {stats.level}</span>
            <div style={{
              flex: 1, height: 8, background: 'rgba(255,255,255,0.2)',
              borderRadius: 4, minWidth: 80, overflow: 'hidden',
            }}>
              <div style={{
                height: '100%', borderRadius: 4,
                background: 'linear-gradient(90deg,var(--yellow),var(--orange))',
                width: `${xpPct}%`, transition: 'width .5s ease',
              }} />
            </div>
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 10, fontWeight: 700 }}>
              {stats.xp} / 500 XP
            </span>
          </div>
        </div>
      </div>

      {/* Stat pills */}
      <div style={{ display: 'flex', gap: 16 }}>
        {[
          { icon: '⭐', val: stats.stars, label: 'Stars' },
          { icon: '🪙', val: stats.coins, label: 'Coins' },
          { icon: '🔥', val: stats.streak, label: 'Streak' },
        ].map(s => (
          <div key={s.label} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'rgba(255,255,255,0.15)',
            borderRadius: 10, padding: '6px 12px',
          }}>
            <span style={{ fontSize: 20 }}>{s.icon}</span>
            <div>
              <div style={{ color: '#fff', fontSize: 18, fontWeight: 900, lineHeight: 1 }}>
                {s.val}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 10, fontWeight: 700 }}>
                {s.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
