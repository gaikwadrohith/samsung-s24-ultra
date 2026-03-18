'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const SPEN_STATS = [
  { value: '2.8ms', label: 'Latency' },
  { value: '4,096', label: 'Pressure Levels' },
  { value: '0.7mm', label: 'Tip Diameter' },
  { value: 'IP68', label: 'Sealed with device' },
]

export default function SPenSection() {
  const ref = useRef<HTMLDivElement>(null)
  const headRef = useRef(null)
  const inView = useInView(headRef, { once: true, margin: '-10%' })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const lineWidth = useTransform(scrollYProgress, [0.1, 0.5], ['0%', '100%'])

  return (
    <section
      ref={ref}
      className="bg-black py-32 px-8 md:px-16 border-t border-[#1a1a1a]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 border-b border-[#1a1a1a] pb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <h2
            className="font-display text-white leading-none tracking-tight"
            style={{ fontSize: 'clamp(52px, 7vw, 96px)' }}
          >
            The S Pen.<br />Always Ready.
          </h2>
          <p className="text-white/30 text-sm max-w-xs leading-relaxed md:text-right">
            Magnetically sealed inside the chassis. No charging required. Always precisely at 2.8ms.
          </p>
        </motion.div>

        {/* Animated horizontal line representing the pen */}
        <div className="mb-16 h-px bg-[#111] relative overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-white/30"
            style={{ width: lineWidth }}
          />
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#111] mb-16">
          {SPEN_STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-black p-8"
            >
              <div
                className="font-display text-white leading-none tracking-tight mb-2"
                style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}
              >
                {stat.value}
              </div>
              <div className="font-mono text-white/25 text-[10px] tracking-[0.35em] uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI features of S Pen */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Note Assist',
              body: 'Summarize and reformat handwritten notes with one tap. Galaxy AI generates a cover page automatically.',
            },
            {
              title: 'Transcript Assist',
              body: 'Record voice memos, get instant transcripts, and summarize meeting notes — with speaker labels.',
            },
            {
              title: 'Sketch to Image',
              body: 'Rough sketch becomes a polished image. On-device generative AI interprets your S Pen strokes.',
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[#1a1a1a] pt-8"
            >
              <h3 className="font-display text-white text-2xl tracking-tight mb-3">
                {item.title}
              </h3>
              <p className="text-white/35 text-sm leading-relaxed">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
