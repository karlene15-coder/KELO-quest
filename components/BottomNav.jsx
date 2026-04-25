const NAV_ITEMS = [
  { id: 'home',     icon: '🏠', label: 'HOME'     },
  { id: 'quests',   icon: '📖', label: 'QUESTS'   },
  { id: 'rewards',  icon: '🏆', label: 'REWARDS'  },
  { id: 'profile',  icon: '👤', label: 'PROFILE'  },
  { id: 'settings', icon: '⚙️', label: 'SETTINGS' },
]

export default function BottomNav({ active, onNav }) {
  return (
    <nav style={{
      background: 'var(--navy)',
      display: 'flex', justifyContent: 'space-around',
      padding: '10px 0 14px',
      position: 'sticky', bottom: 0, zIndex: 100,
      boxShadow: '0 -4px 16px rgba(0,0,0,0.2)',
    }}>
      {NAV_ITEMS.map(item => {
        const isActive = item.id === active
        return (
          <div
            key={item.id}
            onClick={() => onNav(item.id)}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              cursor: 'pointer', padding: '0 12px',
              transition: 'transform .15s',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'none'}
          >
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18,
              background: isActive ? 'var(--blue)' : 'transparent',
              color: isActive ? '#fff' : 'inherit',
            }}>
              {item.icon}
            </div>
            <div style={{
              color: isActive ? 'var(--yellow)' : '#fff',
              fontSize: 10, fontWeight: 800, letterSpacing: 0.5,
            }}>
              {item.label}
            </div>
          </div>
        )
      })}
    </nav>
  )
}
