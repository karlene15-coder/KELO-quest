'use client'
import { useState } from 'react'

const STEPS = [
  { id: 'say',   emoji: '🔊', label: 'SAY IT',   msg: 'Great! You said the letter A! 🔊' },
  { id: 'trace', emoji: '✏️', label: 'TRACE IT', msg: 'Awesome tracing! ✏️' },
  { id: 'find',  emoji: '🔍', label: 'FIND IT',  msg: 'You found the letter! 🔍' },
]

export default function QuestModal({ open, onClose, onComplete, onStep }) {
  const [done, setDone]         = useState([])
  const [feedback, setFeedback] = useState('')

  function handleStep(step) {
    if (done.includes(step.id)) return
    setDone(prev => [...prev, step.id])
    setFeedback(step.msg)
    onStep?.(step.id)
    setTimeout(() => setFeedback(''), 2000)
  }

  function handleComplete() {
    setDone([])
    setFeedback('')
    onComplete?.()
  }

  function handleClose() {
    setDone([])
    setFeedback('')
    onClose?.()
  }

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) handleClose() }}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000,
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'all' : 'none',
        transition: 'opacity .3s',
      }}
    >
      <div style={{
        background: '#fff', borderRadius: 24,
        width: 'min(500px, 90vw)', maxHeight: '80vh', overflowY: 'auto',
        boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        transform: open ? 'scale(1)' : 'scale(0.9)',
        transition: 'transform .3s',
        position: 'relative',
      }}>
        {/* Modal header */}
        <div style={{
          background: 'linear-gradient(135deg,var(--blue),var(--purple))',
          padding: 20, textAlign: 'center',
          borderRadius: '24px 24px 0 0',
        }}>
          <button
            onClick={handleClose}
            style={{
              position: 'absolute', top: 12, right: 16,
              background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff',
              fontSize: 20, width: 32, height: 32, borderRadius: '50%', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >✕</button>
          <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#fff', fontSize: 24, marginBottom: 4 }}>
            ✨ Letter Adventure
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>
            Learning the letter A — Apple, Ant, Arrow!
          </p>
        </div>

        {/* Modal body */}
        <div style={{ padding: 20 }}>
          <div style={{ textAlign: 'center', padding: 16 }}>
            <div style={{
              fontFamily: "'Fredoka One', cursive", fontSize: 100,
              color: 'var(--green)', lineHeight: 1,
              animation: 'bounce 1s ease-in-out infinite',
            }}>Aa</div>
            <p style={{ fontSize: 13, color: '#888', marginTop: 4, fontWeight: 700 }}>
              Tap an activity to begin!
            </p>
          </div>

          {/* Step buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, margin: '16px 0' }}>
            {STEPS.map(step => {
              const isDone = done.includes(step.id)
              return (
                <div
                  key={step.id}
                  onClick={() => handleStep(step)}
                  style={{
                    background: isDone ? 'var(--green)' : 'var(--purple-light)',
                    borderRadius: 12, padding: '12px 8px', textAlign: 'center', cursor: 'pointer',
                    transition: 'transform .2s, background .2s',
                    opacity: isDone ? 0.8 : 1,
                  }}
                  onMouseEnter={e => { if (!isDone) e.currentTarget.style.transform = 'scale(1.05)' }}
                  onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                >
                  <div style={{ fontSize: 28, marginBottom: 4 }}>{step.emoji}</div>
                  <div style={{
                    fontSize: 12, fontWeight: 800,
                    color: isDone ? '#fff' : 'var(--purple-dark)',
                  }}>{isDone ? '✓ Done' : step.label}</div>
                </div>
              )
            })}
          </div>

          {/* Feedback */}
          <div style={{
            textAlign: 'center', fontSize: 14, fontWeight: 800,
            color: 'var(--green)', minHeight: 20, padding: '4px 0',
          }}>
            {feedback}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <button
              onClick={handleClose}
              style={{
                flex: 1, padding: 12, background: '#f5f5f5', border: 'none', borderRadius: 12,
                fontFamily: "'Nunito', sans-serif", fontWeight: 800, cursor: 'pointer', fontSize: 14,
              }}
            >Back</button>
            <button
              onClick={handleComplete}
              style={{
                flex: 2, padding: 12,
                background: 'linear-gradient(135deg,var(--green),#00C853)',
                color: '#fff', border: 'none', borderRadius: 12,
                fontFamily: "'Fredoka One', cursive", fontSize: 16, cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(76,175,80,0.4)',
              }}
            >🎉 Complete Quest!</button>
          </div>
        </div>
      </div>
    </div>
  )
}
