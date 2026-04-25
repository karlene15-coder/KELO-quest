'use client'
import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'

const DEFAULTS = {
  username: 'Reader',
  avatar_emoji: '👦🏾',
  level: 1,
  xp: 0,
  stars: 0,
  coins: 0,
  streak: 0,
}

export function usePlayerStats() {
  const [stats, setStats] = useState(DEFAULTS)
  const [userId, setUserId] = useState(null)
  const [loading, setLoading] = useState(true)

  // ── Load session + profile ──────────────────────────────
  useEffect(() => {
    async function init() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) { setLoading(false); return }
      setUserId(session.user.id)
      await fetchProfile(session.user.id)
    }
    init()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (session) {
          setUserId(session.user.id)
          await fetchProfile(session.user.id)
        } else {
          setUserId(null)
          setStats(DEFAULTS)
        }
      }
    )
    return () => subscription.unsubscribe()
  }, [])

  async function fetchProfile(uid) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', uid)
      .single()

    if (!error && data) setStats(data)
    setLoading(false)
  }

  // ── Award XP / stars / coins after completing a quest ──
  const awardRewards = useCallback(async ({ xp = 50, stars = 5, coins = 20 } = {}) => {
    if (!userId) return

    const newXp    = stats.xp    + xp
    const newStars = stats.stars + stars
    const newCoins = stats.coins + coins
    const levelUp  = newXp >= 500
    const newLevel = levelUp ? stats.level + 1 : stats.level
    const finalXp  = levelUp ? newXp - 500 : newXp

    const updated = { xp: finalXp, stars: newStars, coins: newCoins, level: newLevel }

    setStats(prev => ({ ...prev, ...updated }))

    await supabase
      .from('profiles')
      .update(updated)
      .eq('id', userId)

    return { levelUp, newLevel }
  }, [userId, stats])

  // ── Persist a completed quest step ─────────────────────
  const saveQuestStep = useCallback(async (questId, step) => {
    if (!userId) return
    const { data: existing } = await supabase
      .from('quest_progress')
      .select('steps_done')
      .eq('user_id', userId)
      .eq('quest_id', questId)
      .single()

    const steps = existing?.steps_done ?? []
    if (steps.includes(step)) return

    await supabase.from('quest_progress').upsert({
      user_id: userId,
      quest_id: questId,
      steps_done: [...steps, step],
    })
  }, [userId])

  // ── Mark a quest fully complete ─────────────────────────
  const completeQuest = useCallback(async (questId) => {
    if (!userId) return
    await supabase.from('quest_progress').upsert({
      user_id: userId,
      quest_id: questId,
      completed: true,
      completed_at: new Date().toISOString(),
    })
  }, [userId])

  // ── Update reading session time ─────────────────────────
  const addReadingMinutes = useCallback(async (minutes) => {
    if (!userId) return
    const today = new Date().toISOString().slice(0, 10)
    const { data: session } = await supabase
      .from('daily_sessions')
      .select('minutes_read')
      .eq('user_id', userId)
      .eq('session_date', today)
      .single()

    const total = (session?.minutes_read ?? 0) + minutes
    await supabase.from('daily_sessions').upsert({
      user_id: userId,
      session_date: today,
      minutes_read: total,
    })
    return total
  }, [userId])

  // ── Claim daily goal reward ─────────────────────────────
  const claimDailyReward = useCallback(async () => {
    if (!userId) return
    const today = new Date().toISOString().slice(0, 10)
    await supabase
      .from('daily_sessions')
      .update({ goal_claimed: true })
      .eq('user_id', userId)
      .eq('session_date', today)

    await awardRewards({ xp: 0, stars: 0, coins: 50 })
  }, [userId, awardRewards])

  return {
    stats,
    userId,
    loading,
    awardRewards,
    saveQuestStep,
    completeQuest,
    addReadingMinutes,
    claimDailyReward,
  }
}
