import styles from './Header.module.css'

const CHARS = [
  { cls: 'lexi',   emoji: '🦜', speech: 'Let\'s learn together!',          delay: '0.5s' },
  { cls: 'kelo',   emoji: '👦🏾', speech: '📖',                              delay: '0s'   },
  { cls: 'turtle', emoji: '🐢', speech: 'Slow and steady, read and grow!', delay: '1s'   },
  { cls: 'flash',  emoji: '⭐', speech: 'You\'re a star reader!',           delay: '1.5s' },
]

const PILLS = [
  { icon: '🎮', label: 'GAMIFIED LEARNING' },
  { icon: '🎯', label: 'PERSONALIZED PATHS' },
  { icon: '🛡️', label: 'SAFE & AD-FREE' },
  { icon: '📊', label: 'TRACK PROGRESS' },
]

const FEATURES = [
  { color: '#7E57C2', icon: '📘', title: 'PHONICS',     desc: 'Learn letters and sounds' },
  { color: '#4CAF50', icon: 'Aa', title: 'SIGHT WORDS', desc: 'Recognize words instantly' },
  { color: '#FF7043', icon: '📖', title: 'READING',     desc: 'Build fluency and comprehension' },
  { color: '#1E88E5', icon: '🏆', title: 'REWARDS',     desc: 'Earn stars, coins & badges' },
]

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>

        {/* LEFT — branding */}
        <div className={styles.left}>
          <div className={styles.logoText}>
            <span style={{ color: '#FFD700' }}>K</span>
            <span style={{ color: '#FF4444' }}>E</span>
            <span style={{ color: '#4CAF50' }}>L</span>
            <span style={{ color: '#FF9800' }}>O</span>
          </div>
          <div className={styles.logoSub}>QUEST READERS</div>
          <div className={styles.tagline}>
            Where <span style={{ color: '#FFD700' }}>Reading</span> Becomes an{' '}
            <span style={{ color: '#FFD700' }}>Adventure!</span>
          </div>
          <div className={styles.pills}>
            {PILLS.map(p => (
              <div key={p.label} className={styles.pill}>
                <span>{p.icon}</span> {p.label}
              </div>
            ))}
          </div>
        </div>

        {/* CENTRE — characters */}
        <div className={styles.chars}>
          <div className={styles.charsRow}>
            {CHARS.map(c => (
              <div key={c.cls} className={`${styles.char} ${styles[c.cls]}`}>
                <div className={styles.speech}>{c.speech}</div>
                <div className={styles.charBody} style={{ animationDelay: c.delay }}>
                  {c.emoji}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — feature list */}
        <div className={styles.right}>
          <div className={styles.sideTitle}>BUILDING CONFIDENT READERS</div>
          {FEATURES.map(f => (
            <div key={f.title} className={styles.featItem}>
              <div className={styles.featIcon} style={{ background: f.color }}>{f.icon}</div>
              <div>
                <div className={styles.featTitle}>{f.title}</div>
                <div className={styles.featDesc}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </header>
  )
}
