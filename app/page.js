'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { usePlayerStats } from '@/hooks/usePlayerStats'
import Header from '@/components/Header'
import UserBar from '@/components/UserBar'
import QuestMap from '@/components/QuestMap'
import TodaysQuest from '@/components/TodaysQuest'
import RewardsPanel from '@/components/RewardsPanel'
import DailyGoal from '@/components/DailyGoal'
import ProgressPanel from '@/components/ProgressPanel'
import GuideSidebar from '@/components/GuideSidebar'
import BottomNav from '@/components/BottomNav'
import QuestModal from '@/components/QuestModal'
import Confetti from '@/components/Confetti'
import ChildSelector from '@/components/ChildSelector'
import Login from './login/page'

export default function Home() {
  const [session, setSession] = useState(undefined)
  const [child, setChild] = useState(null)
  const player = usePlayerStats(child)
  const [questOpen, setQuestOpen] = useState(false)
  const [questProgress, setQuestProgress] = useState(3)
  const [confetti, setConfetti] = useState(false)
  const [activeNav, setActiveNav] = useState('home')

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setSession(session)
      if (!session) setChild(null)
    })
    return () => subscription.unsubscribe()
  }, [])

  function fireConfetti() {
    setConfetti(true)
    setTimeout(() => setConfetti(false), 3500)
  }

  async function handleCompleteQuest() {
    setQuestOpen(false)
    const result = await player.awardRewards({ xp: 50, stars: 5, coins: 20 })
    setQuestProgress(p => Math.min(5, p + 1))
    fireConfetti()
    if (result?.levelUp) {
      setTimeout(() => alert(`🎉 Level Up! You're now Level ${result.newLevel}!`), 1600)
    }
  }

  function handleNav(page) {
    setActiveNav(page)
    if (page === 'quests') setQuestOpen(true)
  }

  if (session === undefined) return null
  if (!session) return <Login />
  if (!child) return <ChildSelector onSelect={setChild} />

  return (
    <>
      <Header />
      <UserBar stats={player.stats} child={child} />

      <main style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr 220px',
        gridTemplateRows: 'auto auto',
        gap: 12,
        padding: 12,
      }}>
        <QuestMap />
        <TodaysQuest questProgress={questProgress} onStart={() => setQuestOpen(true)} />
        <RewardsPanel onClaimReward={fireConfetti} />
        <DailyGoal onClaim={player.claimDailyReward} onConfetti={fireConfetti} />
        <ProgressPanel stats={player.stats} />
        <GuideSidebar />
      </main>

      <div style={{
        background: 'linear-gradient(90deg,#1A237E,#283593)',
        padding: '10px 16px',
        textAlign: 'right',
        fontFamily: "'Fredoka One', cursive",
        fontSize: 20,
        letterSpacing: 2,
      }}>
        <span style={{ color: 'var(--orange)' }}>EXPLORE. </span>
        <span style={{ color: 'var(--green)' }}>LEARN. </span>
        <span style={{ color: 'var(--yellow)' }}>READ. </span>
        <span style={{ color: 'var(--red)' }}>ACHIEVE!</span>
      </div>

      <BottomNav active={activeNav} onNav={handleNav} />

      <QuestModal
        open={questOpen}
        onClose={() => setQuestOpen(false)}
        onComplete={handleCompleteQuest}
        onStep={step => player.saveQuestStep(1, step)}
      />

      {confetti && <Confetti />}
    </>
  )
}
