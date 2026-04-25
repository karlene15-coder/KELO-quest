'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

const AVATARS = ['👦🏾', '👧🏾', '👦🏽', '👧🏽', '👦🏿', '👧🏿']

export default function ChildSelector({ onSelect }) {
  const [children, setChildren] = useState([])
  const [loading, setLoading] = useState(true)
  const [adding, setAdding] = useState(false)
  const [newName, setNewName] = useState('')
  const [newAvatar, setNewAvatar] = useState(AVATARS[0])

  useEffect(() => { loadChildren() }, [])

  async function loadChildren() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data } = await supabase
      .from('children')
      .select('*')
      .eq('parent_id', user.id)
    setChildren(data ?? [])
    setLoading(false)
  }

  async function addChild(e) {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()
    const { data } = await supabase
      .from('children')
      .insert({ parent_id: user.id, name: newName, avatar_emoji: newAvatar })
      .select()
      .single()
    setChildren(prev => [...prev, data])
    setAdding(false)
    setNewName('')
  }

  if (loading) return (
    <div style={{ textAlign: 'center', padding: 60, fontFamily: "'Nunito', sans-serif" }}>
      Loading profiles...
    </div>
  )

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      fontFamily: "'Nunito', sans-serif",
    }}>
      <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 28, color: 'var(--navy)', marginBottom: 8 }}>
        Who&apos;s reading today?
      </div>
      <p style={{ color: '#666', marginBottom: 32 }}>Choose a reader to continue their adventure</p>

      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 32 }}>
        {children.map(child => (
          <div
            key={child.id}
            onClick={() => onSelect(child)}
            style={{
              background: '#fff',
              borderRadius: 20,
              padding: '28px 24px',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: 'var(--shadow)',
              transition: 'transform .15s',
              minWidth: 120,
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px) scale(1.03)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'none'}
          >
            <div style={{ fontSize: 56, marginBottom: 8 }}>{child.avatar_emoji ?? '👦🏾'}</div>
            <div style={{ fontWeight: 900, color: 'var(--navy)', fontSize: 16 }}>{child.name}</div>
            <div style={{ fontSize: 12, color: '#888', marginTop: 4 }}>
              Level {child.level ?? 1} · {child.xp ?? 0} XP
            </div>
          </div>
        ))}

        {adding ? (
          <form
            onSubmit={addChild}
            style={{
              background: '#fff',
              borderRadius: 20,
              padding: '24px 20px',
              boxShadow: 'var(--shadow)',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              minWidth: 160,
            }}
          >
            <input
              autoFocus
              placeholder="Child's name"
              value={newName}
              onChange={e => setNewName(e.target.value)}
              required
              style={{
                padding: '8px 12px', borderRadius: 10,
                border: '2px solid var(--blue-light)',
                fontFamily: 'inherit', fontSize: 14,
              }}
            />
            <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
              {AVATARS.map(a => (
                <span
                  key={a}
                  onClick={() => setNewAvatar(a)}
                  style={{
                    fontSize: 22, cursor: 'pointer',
                    opacity: newAvatar === a ? 1 : 0.4,
                    transform: newAvatar === a ? 'scale(1.3)' : 'none',
                    transition: 'all .15s',
                  }}
                >
                  {a}
                </span>
              ))}
            </div>
            <button type="submit" style={{
              background: 'var(--green)', color: '#fff',
              border: 'none', borderRadius: 10,
              padding: '8px', fontWeight: 900,
              fontFamily: 'inherit', cursor: 'pointer',
            }}>
              Add Reader
            </button>
          </form>
        ) : (
          <div
            onClick={() => setAdding(true)}
            style={{
              background: 'rgba(30,136,229,0.08)',
              border: '2px dashed var(--blue)',
              borderRadius: 20,
              padding: '28px 24px',
              textAlign: 'center',
              cursor: 'pointer',
              minWidth: 120,
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 8, color: 'var(--blue)' }}>＋</div>
            <div style={{ fontWeight: 800, color: 'var(--blue)', fontSize: 13 }}>Add Reader</div>
          </div>
        )}
      </div>

      <button
        onClick={() => supabase.auth.signOut()}
        style={{
          background: 'none', border: 'none',
          color: '#aaa', fontSize: 13,
          cursor: 'pointer', fontFamily: 'inherit',
        }}
      >
        Sign out
      </button>
    </div>
  )
}
