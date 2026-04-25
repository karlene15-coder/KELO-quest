const GUIDES = [
  { emoji: '👦🏾', name: 'Kelo',   gradient: 'linear-gradient(135deg,#1565C0,#42A5F5)', desc: 'Your quest guide who loves reading and adventures!' },
  { emoji: '🦜',   name: 'Lexi',   gradient: 'linear-gradient(135deg,#B71C1C,#EF5350)', desc: 'The Word Bird who helps you learn new words!' },
  { emoji: '🐢',   name: 'Turtle', gradient: 'linear-gradient(135deg,#1B5E20,#66BB6A)', desc: 'Smart steps every day lead to big success!' },
  { emoji: '⭐',   name: 'Flash',  gradient: 'linear-gradient(135deg,#E65100,#FFCA28)', desc: 'The Sight Word Star who makes reading super fun!' },
]

export default function GuideSidebar() {
  return (
    <div style={{
      gridColumn: 4, gridRow: '1 / 3',
      background: 'var(--card)', borderRadius: 'var(--r)', boxShadow: 'var(--shadow)', overflow: 'hidden',
    }}>
      <div style={{
        background: 'linear-gradient(90deg,#F57F17,#FFC107)',
        padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{ fontSize: 18 }}>👥</span>
        <h3 style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--navy)', fontSize: 16 }}>
          MEET YOUR GUIDES
        </h3>
      </div>
      <div style={{ padding: '10px 14px' }}>
        {GUIDES.map((g, i) => (
          <div key={g.name} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '8px 0',
            borderBottom: i < GUIDES.length - 1 ? '1px solid var(--bg)' : 'none',
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: '50%', background: g.gradient,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 28, flexShrink: 0, boxShadow: '0 3px 10px rgba(0,0,0,0.15)',
            }}>{g.emoji}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 900, color: 'var(--navy)', margin: 0 }}>{g.name}</div>
              <div style={{ fontSize: 10, color: '#666', lineHeight: 1.3 }}>{g.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
