'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const AI_FEATURES = [
  {
    name: 'Circle to Search',
    icon: '◎',
    description:
      'Circle anything on your screen — images, text, video frames — and instantly search Google without leaving your app.',
    badge: 'Powered by Google',
  },
  {
    name: 'Live Translate',
    icon: '⟷',
    description:
      'Real-time voice translation during phone calls. Two people, two languages, one conversation.',
    badge: '13 languages',
  },
  {
    name: 'Generative Edit',
    icon: '✦',
    description:
      'Move, remove, or resize objects in photos. Galaxy AI fills in the background seamlessly — entirely on-device.',
    badge: 'On-device',
  },
  {
    name: 'Note Assist',
    icon: '≡',
    description:
      'Summarize, format, and auto-generate cover pages from your handwritten S Pen notes in seconds.',
    badge: 'S Pen',
  },
  {
    name: 'Transcript Assist',
    icon: '♪',
    description:
      'Record, transcribe, and summarize meetings, lectures, or conversations — with speaker labels.',
    badge: 'Recorder app',
  },
  {
    name: 'Chat Assist',
    icon: '✉',
    description:
      'Tone detection and auto-suggestions across every messaging app. Formal, casual, poetic — your choice.',
    badge: 'All apps',
  },
]

export default function AISection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headRef = useRef(null)
  const inView = useInView(headRef, { once: true, margin: '-10%' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])

  return (
    <section
      ref={sectionRef}
      className="relative bg-black py-32 px-8 md:px-16 border-t border-[#1a1a1a] overflow-hidden"
    >
      {/* Subtle radial background glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,255,255,0.03) 0%, transparent 70%)',
          y: bgY,
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 border-b border-[#1a1a1a] pb-8"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="font-mono text-white/20 text-[10px] tracking-[0.4em] uppercase mb-3">
                Galaxy AI
              </p>
              <h2 className="font-display text-white leading-none tracking-tight"
                style={{ fontSize: 'clamp(52px, 7vw, 96px)' }}>
                Intelligence<br />at Every Layer.
              </h2>
            </div>
            <p className="text-white/30 text-sm max-w-xs leading-relaxed md:text-right">
              Six AI features built into the OS. Runs on-device or in the cloud — transparently, privately.
            </p>
          </div>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#111]">
          {AI_FEATURES.map((feat, i) => (
            <AIFeatureCard key={i} feat={feat} index={i} />
          ))}
        </div>

        {/* Bottom callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-5%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-[#1a1a1a] pt-12"
        >
          <div>
            <p className="font-display text-white text-2xl md:text-4xl tracking-tight">
              Privacy by design.
            </p>
            <p className="text-white/30 text-sm mt-2 max-w-sm leading-relaxed">
              On-device processing means your data never leaves your phone. Samsung Knox protects every AI operation at the hardware level.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="font-display text-white text-4xl">7</div>
              <div className="text-white/30 text-xs tracking-widest uppercase mt-1">Years Updates</div>
            </div>
            <div className="w-px h-12 bg-[#1a1a1a]" />
            <div className="text-center">
              <div className="font-display text-white text-4xl">6</div>
              <div className="text-white/30 text-xs tracking-widest uppercase mt-1">AI Features</div>
            </div>
            <div className="w-px h-12 bg-[#1a1a1a]" />
            <div className="text-center">
              <div className="font-display text-white text-4xl">13</div>
              <div className="text-white/30 text-xs tracking-widest uppercase mt-1">Languages</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function AIFeatureCard({
  feat,
  index,
}: {
  feat: (typeof AI_FEATURES)[0]
  index: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="bg-black p-8 group hover:bg-[#0a0a0a] transition-colors duration-500"
    >
      {/* Icon */}
      <div className="text-white/20 text-2xl mb-6 group-hover:text-white/40 transition-colors duration-500">
        {feat.icon}
      </div>

      {/* Badge */}
      <div className="inline-flex items-center border border-[#222] px-2 py-0.5 mb-4">
        <span className="text-white/25 text-[9px] tracking-[0.3em] uppercase font-mono">
          {feat.badge}
        </span>
      </div>

      {/* Name */}
      <h3 className="font-display text-white text-2xl tracking-tight mb-3">
        {feat.name}
      </h3>

      {/* Description */}
      <p className="text-white/35 text-sm leading-relaxed">{feat.description}</p>

      {/* Bottom hover line */}
      <div className="mt-6 h-px bg-white/0 group-hover:bg-white/10 transition-colors duration-500" />
    </motion.div>
  )
}
