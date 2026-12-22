import React, { useEffect, useRef, useState } from 'react'
import { motion, MotionConfig, useReducedMotion, animate, useMotionValue } from 'framer-motion'

import { IGNITION_PHASES, START, END, CX, CY, R, point, arc, TICKS, shouldPlayIgnition, markPlayed, GAUGE_VIEWBOX, GAUGE_RENDER_WIDTH, NEEDLE_PATH, needleTransform } from './ignitionGeometry'
export { shouldPlayIgnition } from './ignitionGeometry'
const snap = [0.22, 1, 0.36, 1]
const sweep = [0.32, 0.04, 0.24, 1]

/**
 * Original analog/digital cluster-inspired entrance. Total duration defaults
 * to 1.65 seconds; speed > 1 plays faster. onReveal fires at the start of exit;
 * onComplete fires once after exit, skip, or reduced-motion opt-out.
 */
export default function SpeedoEntrance({ onComplete, onReveal, enabled = true, speed = 1 }) {
  const [show, setShow] = useState(() => enabled && shouldPlayIgnition())
  const [count, setCount] = useState(0)
  const [ready, setReady] = useState(false)
  const reducedMotion = useReducedMotion()
  const completeRef = useRef(onComplete)
  const revealRef = useRef(onReveal)
  const completeOnce = useRef(false)
  const revealOnce = useRef(false)
  const skipRef = useRef(null)
  const needleRef = useRef(null)
  const needleAngle = useMotionValue(START)
  const finished = useRef(false)
  const factor = 1 / Math.max(.25, Number(speed) || 1)
  const t = IGNITION_PHASES
  const total = t.total * factor
  completeRef.current = onComplete
  revealRef.current = onReveal

  const reveal = () => {
    if (revealOnce.current) return
    revealOnce.current = true
    revealRef.current?.()
  }
  const finish = () => {
    if (completeOnce.current) return
    completeOnce.current = true
    finished.current = true
    markPlayed()
    reveal()
    setShow(false)
    completeRef.current?.()
  }

  useEffect(() => {
    if (!show || reducedMotion || !enabled) { finish(); return }
    markPlayed()
    const prior = document.activeElement
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    skipRef.current?.focus({ preventScroll: true })
    const skipKey = event => {
      event.preventDefault()
      event.stopPropagation()
      finish()
    }
    window.addEventListener('keydown', skipKey, true)
    // Framer Motion interpolates only the number. Write a native SVG
    // rotation attribute rather than a CSS transform/origin on a motion.g.
    needleAngle.set(START)
    needleRef.current?.setAttribute('transform', needleTransform(START))
    const unsubscribeNeedle = needleAngle.on('change', angle => {
      needleRef.current?.setAttribute('transform', needleTransform(angle))
    })
    const needleAnimation = animate(needleAngle, [START, START, END, START], {
      duration: t.reveal * factor,
      times: [0, t.selfCheck / t.reveal, t.peak / t.reveal, 1],
      ease: ['linear', sweep, snap]
    })
    const start = performance.now()
    let raf
    let last = -1
    const update = now => {
      if (finished.current) return
      const elapsed = (now - start) / 1000 / factor
      const next = Math.min(100, Math.max(0, Math.round((elapsed - t.selfCheck) / (t.peak - t.selfCheck) * 100)))
      if (next !== last) { last = next; setCount(next) }
      if (elapsed < t.peak) raf = requestAnimationFrame(update)
    }
    raf = requestAnimationFrame(update)
    const peakTimer = setTimeout(() => { setCount(100); setReady(true) }, t.peak * factor * 1000)
    const revealTimer = setTimeout(reveal, t.reveal * factor * 1000)
    const endTimer = setTimeout(finish, total * 1000)
    return () => {
      needleAnimation.stop()
      unsubscribeNeedle()
      cancelAnimationFrame(raf)
      clearTimeout(peakTimer)
      clearTimeout(revealTimer)
      clearTimeout(endTimer)
      window.removeEventListener('keydown', skipKey, true)
      document.body.style.overflow = oldOverflow
      if (prior instanceof HTMLElement && prior !== document.body) prior.focus({ preventScroll: true })
    }
  }, [show, reducedMotion, enabled, factor, total, needleAngle])

  if (!show || reducedMotion || !enabled) return null
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="ignition-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Portfolio startup animation. Click or press any key to skip."
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 1, 0] }}
        transition={{ duration: total, times: [0, t.reveal / t.total, 1], ease: ['linear', snap] }}
        onClick={finish}
      >
        <motion.div className="ignition-cluster"
          style={{ '--ignition-width': `${GAUGE_RENDER_WIDTH}px`, '--ignition-aspect': GAUGE_VIEWBOX.width / GAUGE_VIEWBOX.height }}
          initial={{ opacity: 0, scale: .96 }}
          animate={{ opacity: [0, 1, 1, 1], scale: [.96, 1, 1, 1.06] }}
          transition={{ duration: total, times: [0, t.selfCheck / t.total, t.reveal / t.total, 1], ease: ['easeOut', 'linear', snap] }}
          aria-hidden="true">
          <svg className="ignition-svg" viewBox={`${GAUGE_VIEWBOX.x} ${GAUGE_VIEWBOX.y} ${GAUGE_VIEWBOX.width} ${GAUGE_VIEWBOX.height}`} preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d={arc(R, START, END)} stroke="var(--ignition-stone)" strokeWidth="1.2" />
            <motion.path d={arc(R + 5, START, END)} stroke="#38BDF8" strokeWidth="2.7" strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 1 }} animate={{ pathLength: [0, 0, 1, 1], opacity: [1, 1, 1, .30] }}
              transition={{ duration: t.reveal * factor, times: [0, t.selfCheck / t.reveal, t.peak / t.reveal, 1], ease: ['linear', sweep, 'easeOut'] }} />
            {TICKS.map(tick => <line key={tick.index} x1={tick.x1} y1={tick.y1} x2={tick.x2} y2={tick.y2}
              stroke={tick.peak ? '#0284C7' : 'var(--ignition-stone)'} strokeWidth={tick.major ? 1.8 : 1} strokeLinecap="round" />)}
            {[START, 0, END].map((angle, index) => {
              const [x, y] = point(angle, 74)
              return <text key={angle} x={x} y={y + 3} fill="var(--ignition-muted)" textAnchor="middle" fontSize="9" fontFamily="var(--mono)">{index * 50}</text>
            })}
            <text x="150" y="78" textAnchor="middle" fill="var(--ignition-muted)" fontFamily="var(--mono)" letterSpacing="2" fontSize="8">IGNITION</text>
            <g ref={needleRef} transform={needleTransform(START)}>
              <path d={NEEDLE_PATH} fill="var(--ignition-ink)" />
            </g>
            <circle cx={CX} cy={CY} r="7" fill="var(--ignition-canvas)" stroke="var(--ignition-ink)" strokeWidth="1.1" />
            <circle cx={CX} cy={CY} r="3.8" fill="#0284C7" />
            {[0,1,2].map((index) => <motion.circle key={index} cx={132 + index * 18} cy="148" r="2.4"
              initial={{ fill: '#E4DFD5', opacity: .65 }}
              animate={{ fill: ['#E4DFD5', '#38BDF8', '#38BDF8', '#E4DFD5'], opacity: [.65, 1, 1, .65] }}
              transition={{ duration: t.reveal * factor, times: [0, .12, .72, 1] }} />)}
            <text x="150" y="184" textAnchor="middle" fill="var(--ignition-ink)" fontFamily="var(--mono)" fontSize="31" fontWeight="600" letterSpacing="-1.6" style={{ fontVariantNumeric: 'tabular-nums' }}>{String(count).padStart(2, '0')}<tspan fontSize="13" fill="var(--ignition-muted)">%</tspan></text>
            <rect x="115" y="196" width="70" height="19" rx="9.5" fill={ready ? 'var(--ignition-ready)' : 'var(--ignition-neutral)'} />
            <text x="150" y="209" textAnchor="middle" fill={ready ? '#0369A1' : 'var(--ignition-muted)'} fontFamily="var(--mono)" fontSize="8.5" letterSpacing=".8" fontWeight="600">{ready ? 'READY' : 'SELF-CHECK'}</text>
            <text x="150" y="238" textAnchor="middle" fill="var(--ignition-muted)" fontFamily="var(--mono)" fontSize="9" letterSpacing="2.4">MONISH.DEV</text>
          </svg>
        </motion.div>
        <button ref={skipRef} type="button" className="ignition-skip" onClick={event => { event.stopPropagation(); finish() }}>Click or press any key to skip</button>
      </motion.div>
    </MotionConfig>
  )
}
