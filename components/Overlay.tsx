'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'

interface Phase {
  startPct: number
  endPct: number
  side: 'center' | 'left' | 'right'
  headline: string
  sub: string
  detail?: string
  index: number
}

const RAW_PHASES = [
  {
    startPct: 0,
    endPct: 0.12,
    side: 'center' as const,
    headline: 'Galaxy S24 Ultra.',
    sub: 'The ultimate expression of Galaxy.',
    detail: 'Titanium. AI. And a camera that sees more than your eyes.',
  },
  {
    startPct: 0.13,
    endPct: 0.26,
    side: 'left' as const,
    headline: 'Titanium.',
    sub: 'Strength meets light.',
    detail:
      'Grade 2 Titanium frame — the same alloy used in aerospace — forged into the thinnest S Ultra ever.',
  },
  {
    startPct: 0.27,
    endPct: 0.40,
    side: 'right' as const,
    headline: 'Galaxy AI\nis here.',
    sub: 'Intelligence reimagined.',
    detail:
      'Circle to Search. Live Translate. Generative Edit. AI that works as fast as you think.',
  },
  {
    startPct: 0.41,
    endPct: 0.55,
    side: 'left' as const,
    headline: 'Snapdragon\n8 Gen 3.',
    sub: 'For Galaxy.',
    detail:
      'The world\u2019s first mobile processor with on-device ray tracing. Every pixel, physics-simulated.',
  },
  {
    startPct: 0.56,
    endPct: 0.70,
    side: 'right' as const,
    headline: '200MP\nPro-Visual.',
    sub: 'Optical quality at 10\u00d7.',
    detail:
      'A sensor so large it captures light you can\u2019t see. Every detail, every shadow, every soul.',
  },
  {
    startPct: 0.71,
    endPct: 0.88,
    side: 'left' as const,
    headline: '5000 mAh.',
    sub: 'Built for the long haul.',
    detail:
      'Intelligent power management learns your usage and extends battery life automatically.',
  },
]

const PHASES: Phase[] = RAW_PHASES.map((p, i) => ({ ...p, index: i }))

// ─── Individual phase (each is its own component so hooks are stable) ────────
function PhaseBlock({
  phase,
  scrollYProgress,
}: {
  phase: Phase
  scrollYProgress: MotionValue<number>
}) {
  const opacity = useTransform(
    scrollYProgress,
    [phase.startPct, phase.startPct + 0.03, phase.endPct - 0.03, phase.endPct],
    [0, 1, 1, 0]
  )
  const y = useTransform(
    scrollYProgress,
    [phase.startPct, phase.startPct + 0.04],
    [36, 0]
  )

  const posClass =
    phase.side === 'center'
      ? 'inset-0 flex flex-col items-center justify-center text-center px-8'
      : phase.side === 'left'
      ? 'inset-0 flex flex-col justify-center pl-12 md:pl-20 lg:pl-32 pr-8 max-w-[58%] text-left'
      : 'inset-0 flex flex-col justify-center pr-12 md:pr-20 lg:pr-32 pl-8 ml-auto max-w-[58%] text-right'

  return (
    <motion.div
      className={`absolute z-10 pointer-events-none ${posClass}`}
      style={{ opacity, y }}
    >
      <p className="font-mono text-white/20 text-[10px] tracking-[0.45em] uppercase mb-3">
        {String(phase.index + 1).padStart(2, '0')} —
      </p>
      <h2
        className="font-display text-white leading-none whitespace-pre-line"
        style={{
          fontSize: 'clamp(48px, 7.5vw, 108px)',
          letterSpacing: '-0.025em',
          textShadow: '0 2px 60px rgba(0,0,0,0.9)',
        }}
      >
        {phase.headline}
      </h2>
      <p
        className="mt-3 text-white/55 font-light"
        style={{ fontSize: 'clamp(13px, 1.5vw, 18px)' }}
      >
        {phase.sub}
      </p>
      {phase.detail && (
        <p
          className="mt-3 text-white/30 font-light max-w-xs"
          style={{ fontSize: 'clamp(11px, 1vw, 13px)', lineHeight: 1.75 }}
        >
          {phase.detail}
        </p>
      )}
      <div
        className="mt-5 h-px bg-white/20"
        style={{
          width: 40,
          marginLeft: phase.side === 'right' ? 'auto' : 0,
        }}
      />
    </motion.div>
  )
}

function ScrollHint({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0])
  return (
    <motion.div
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none"
      style={{ opacity }}
    >
      <span className="font-mono text-white/25 text-[10px] tracking-[0.45em] uppercase">
        Scroll
      </span>
      <div className="w-px h-10 bg-gradient-to-b from-white/25 to-transparent" />
    </motion.div>
  )
}

export default function Overlay() {
  const wrapperRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  })

  return (
    <div
      ref={wrapperRef}
      className="absolute inset-0 pointer-events-none"
      style={{ height: '500vh', top: 0 }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {PHASES.map((phase) => (
          <PhaseBlock
            key={phase.index}
            phase={phase}
            scrollYProgress={scrollYProgress}
          />
        ))}
        <ScrollHint scrollYProgress={scrollYProgress} />
      </div>
    </div>
  )
}
