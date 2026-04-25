'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  async function signIn(e) {
    e.preventDefault()
    setLoading(true)
    await supabase.auth.signInWithOtp({ email })
    setSent(true)
    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg)',
      fontFamily: "'Nunito', sans-serif",
    }}>
      <div style={{
        background: '#fff',
        borderRadius: 20,
        padding: 40,
        width: 360,
        boxShadow: 'var(--shadow)',
        textAlign: 'center',
      }}>
        <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 42, marginBottom: 4 }}>
          <span style={{ color: '#FFD700' }}>K</span>
          <span style={{ color: '#FF4444' }}>E</span>
          <span style={{ color: '#4CAF50' }}>L</span>
          <span style={{ color: '#FF9800' }}>O</span>
        </div>
        <div style={{
          background: 'var(--navy)',
          color: '#fff',
          fontFamily: "'Fredoka One', cursive",
          fontSize: 14,
          letterSpacing: 2,
          padding: '4px 14px',
          borderRadius: 20,
          display: 'inline-block',
          marginBottom: 24,
        }}>
          QUEST READERS
        </div>

        {sent ? (
          <div>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📬</div>
            <p style={{ fontWeight: 800, color: 'var(--navy)' }}>Check your email!</p>
            <p style={{ fontSize: 13, color: '#666', marginTop: 8 }}>
              We sent a magic login link to <strong>{email}</strong>
            </p>
          </div>
        ) : (
          <form onSubmit={signIn} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ fontWeight: 800, color: 'var(--navy)', marginBottom: 8 }}>
              Parent / Guardian Login
            </p>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{
                padding: '12px 16px',
                borderRadius: 12,
                border: '2px solid var(--blue-light)',
                fontSize: 15,
                fontFamily: 'inherit',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                background: 'linear-gradient(135deg, #1565C0, #1E88E5)',
                color: '#fff',
                border: 'none',
                borderRadius: 12,
                padding: '14px',
                fontSize: 15,
                fontWeight: 900,
                fontFamily: "'Fredoka One', cursive",
                letterSpacing: 1,
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? 'Sending...' : '✉️ Send Magic Link'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
