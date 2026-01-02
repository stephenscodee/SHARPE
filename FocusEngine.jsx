import React, { useState, useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const FOCUS_TIME = 20 * 60 // 20 minutes for "short burst"
const MODES = { IDLE: 'IDLE', FOCUS: 'FOCUS', BREAK: 'BREAK' }

export default function FocusEngine({ onComplete }) {
  const [mode, setMode] = useState(MODES.IDLE)
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME)
  const [distractions, setDistractions] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  
  const timerRef = useRef(null)
  const startTimeRef = useRef(null)

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && mode === MODES.FOCUS) {
        setDistractions(d => d + 1)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [mode])

  useEffect(() => {
    if (mode === MODES.FOCUS && !isPaused) {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(timerRef.current)
            handleComplete()
            return 0
          }
          return t - 1
        })
      }, 1000)
    } else {
      clearInterval(timerRef.current)
    }
    return () => clearInterval(timerRef.current)
  }, [mode, isPaused])

  const handleStart = () => {
    setMode(MODES.FOCUS)
    setIsPaused(false)
    startTimeRef.current = Date.now()
  }

  const handleComplete = () => {
    const sessionData = {
      focusTime: FOCUS_TIME,
      distractionTime: distractions * 15, // Estimate 15-30s per tab switch
      distractions
    }
    onComplete(sessionData)
    setMode(MODES.IDLE)
    setTimeLeft(FOCUS_TIME)
    setDistractions(0)
  }

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="glass" style={{ padding: '3rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <AnimatePresence>
        {mode === MODES.FOCUS && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="focus-pulse"
            style={{ 
              position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
              border: '2px solid var(--accent-primary)', borderRadius: '24px', pointerEvents: 'none'
            }}
          />
        )}
      </AnimatePresence>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <h2 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          {mode === MODES.IDLE ? 'Ready to Focus?' : 'Deep Focus Active'}
        </h2>
        
        <div style={{ fontSize: '6rem', fontWeight: '900', margin: '2rem 0', fontVariantNumeric: 'tabular-nums' }}>
          {formatTime(timeLeft)}
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          {mode === MODES.IDLE ? (
            <button 
              onClick={handleStart}
              className="glass" 
              style={{ padding: '1.5rem 3rem', display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--accent-primary)' }}
            >
              <Play size={24} fill="currentColor" />
              <span style={{ fontWeight: 'bold' }}>START SESSION</span>
            </button>
          ) : (
            <>
              <button 
                onClick={() => setIsPaused(!isPaused)}
                className="glass" 
                style={{ width: '64px', height: '64px', display: 'grid', placeItems: 'center' }}
              >
                {isPaused ? <Play size={24} /> : <Pause size={24} />}
              </button>
              <button 
                onClick={() => { setMode(MODES.IDLE); setTimeLeft(FOCUS_TIME); }}
                className="glass" 
                style={{ width: '64px', height: '64px', display: 'grid', placeItems: 'center' }}
              >
                <RotateCcw size={24} />
              </button>
            </>
          )}
        </div>

        {distractions > 0 && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)', justifyContent: 'center' }}
          >
            <Zap size={16} fill="currentColor" />
            <span>{distractions} distraction pulses detected</span>
          </motion.div>
        )}
      </div>
    </div>
  )
}
