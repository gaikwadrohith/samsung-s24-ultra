'use client'

import { useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const LENSES = [
  {
    id: 'main',
    label: '0.6x',
    name: 'Ultra-Wide',
    mp: '12MP',
    aperture: 'f/2.2',
    fov: '120°',
    detail: 'Capture expansive landscapes and architecture with zero distortion correction.',
  },
  {
    id: 'wide',
    label: '1x',
    name: 'Main',
    mp: '200MP',
    aperture: 'f/1.7',
    fov: '85°',
    detail:
      '1/1.3" sensor. Dual pixel PDAF. The largest sensor ever in an S series phone.',
    featured: true,
  },
  {
    id: '3x',
    label: '3x',
    name: 'Telephoto',
    mp: '10MP',
    aperture: 'f/2.4',
    fov: '36°',
    detail: 'Optical zoom with OIS. Portraits with natural subject separation.',
  },
  {
    id: '5x',
    label: '5x',
    name: 'Telephoto',
    mp: '50MP',
    aperture: 'f/3.4',
    fov: '22°',
    detail:
      'The highest resolution telephoto on any smartphone. Up to 100× Space Zoom.',
  },
]

export default function CameraSection() {
  const [active, setActive] = useState(1)
  const ref = useRef<HTMLDivElement>(null)
  const headRef = useRef(null)
  const inView = useInView(headRef, { once: true, margin: '-10%' })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const titleX = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  return (
    <section
      ref={ref}
      className="bg-black py-32 border-t border-[#1a1a1a] overflow-hidden"
    >
      {/* Scrolling marquee headline */}
      <div className="overflow-hidden mb-20">
        <motion.div style={{ x: titleX }}>
          <p
            className="font-display text-white/05 whitespace-nowrap select-none"
            style={{ fontSize: 'clamp(80px, 12vw, 180px)', letterSpacing: '-0.03em' }}
          >
            200MP · 5× OPTICAL · 10× LOSSLESS · NIGHTOGRAPHY · 8K VIDEO · 200MP · 5× OPTICAL
          </p>
        </motion.div>
      </div>

      <div className="px-8 md:px-16 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-[#1a1a1a] pb-8"
        >
          <h2
            className="font-display text-white leading-none tracking-tight"
            style={{ fontSize: 'clamp(52px, 7vw, 96px)' }}
          >
            See Everything.
          </h2>
          <p className="text-white/30 text-sm max-w-xs leading-relaxed md:text-right">
            Four lenses. One unified ProVisual Engine. Every focal length optimised for AI-enhanced output.
          </p>
        </motion.div>

        {/* Lens selector */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#111] mb-16">
          {LENSES.map((lens, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`bg-black p-6 text-left transition-colors duration-300 ${
                active === i ? 'bg-[#0e0e0e]' : 'hover:bg-[#080808]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`font-display text-3xl tracking-tight transition-colors duration-300 ${
                    active === i ? 'text-white' : 'text-white/30'
                  }`}
                >
                  {lens.label}
                </span>
                {lens.featured && (
                  <span className="text-[9px] tracking-[0.3em] uppercase font-mono text-white/20 border border-[#222] px-2 py-0.5">
                    Hero
                  </span>
                )}
              </div>
              <div className={`text-xs tracking-widest uppercase transition-colors duration-300 ${active === i ? 'text-white/60' : 'text-white/20'}`}>
                {lens.name}
              </div>
              <div className={`mt-1 font-mono text-xs transition-colors duration-300 ${active === i ? 'text-white/40' : 'text-white/15'}`}>
                {lens.mp}
              </div>
            </button>
          ))}
        </div>

        {/* Active lens detail */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#1a1a1a] pt-10"
        >
          <div>
            <p className="font-mono text-white/20 text-[10px] tracking-[0.4em] uppercase mb-2">
              Resolution
            </p>
            <p className="font-display text-white text-5xl tracking-tight">
              {LENSES[active].mp}
            </p>
          </div>
          <div>
            <p className="font-mono text-white/20 text-[10px] tracking-[0.4em] uppercase mb-2">
              Aperture / FOV
            </p>
            <p className="font-display text-white text-5xl tracking-tight">
              {LENSES[active].aperture}
            </p>
            <p className="text-white/30 text-sm mt-1">{LENSES[active].fov} field of view</p>
          </div>
          <div className="flex items-center">
            <p className="text-white/40 text-sm leading-relaxed">
              {LENSES[active].detail}
            </p>
          </div>
        </motion.div>

        {/* Video callout row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-5%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 flex flex-wrap gap-6 border-t border-[#1a1a1a] pt-10"
        >
          {[
            { label: 'Max Resolution', value: '8K @ 30fps' },
            { label: 'Slow Motion', value: '240fps @ 1080p' },
            { label: 'Log Video', value: 'Expert RAW' },
            { label: 'Front Camera', value: '12MP f/2.2' },
          ].map((stat, i) => (
            <div key={i} className="flex-1 min-w-[140px]">
              <p className="font-mono text-white/20 text-[9px] tracking-[0.35em] uppercase mb-2">
                {stat.label}
              </p>
              <p className="font-display text-white text-2xl md:text-3xl tracking-tight">
                {stat.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
