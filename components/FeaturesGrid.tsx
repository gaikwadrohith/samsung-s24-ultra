'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

const features = [
  {
    num: '01',
    title: 'Display',
    headline: '6.8" QHD+ Dynamic\nAMOLED 2X',
    detail:
      '1-120Hz adaptive refresh. 2600 nits peak brightness. Flat panel with Vision Booster for outdoor clarity. Gorilla Armor with 75% reflection reduction.',
    tag: 'Vision',
  },
  {
    num: '02',
    title: 'Processor',
    headline: 'Snapdragon 8 Gen 3\nFor Galaxy',
    detail:
      '12GB LPDDR5X RAM. 3nm architecture. First mobile chip with on-device ray tracing. Runs generative AI models entirely on-device.',
    tag: 'Performance',
  },
  {
    num: '03',
    title: 'Camera System',
    headline: '200MP\nPro-Visual Engine',
    detail:
      '200MP main sensor. 50MP 5x optical telephoto. 10MP 3x optical. 12MP ultra-wide. Nightography AI. ProVisual Engine with dual-pixel PDAF.',
    tag: 'Imaging',
  },
  {
    num: '04',
    title: 'S Pen',
    headline: 'Integrated\nLow-Latency Stylus',
    detail:
      '2.8ms response time. 4,096 pressure levels. AI-assisted handwriting recognition. Note Assist, Transcript Assist and Chat Assist built in.',
    tag: 'Creativity',
  },
  {
    num: '05',
    title: 'Battery',
    headline: '5000 mAh.\nAll Day. Every Day.',
    detail:
      '45W wired fast charging. Fast Wireless Charging 2.0. Wireless PowerShare. Intelligent battery management learns your usage patterns.',
    tag: 'Endurance',
  },
  {
    num: '06',
    title: 'Durability',
    headline: 'Titanium Frame.\nIP68 Certified.',
    detail:
      'Grade 2 Titanium side rails. Corning Gorilla Glass Armor. IP68 water and dust resistance. Samsung Knox security built into every chip.',
    tag: 'Build',
  },
]

export default function FeaturesGrid() {
  return (
    <section
      id="features"
      className="bg-black py-32 px-8 md:px-16"
    >
      {/* Section header */}
      <div className="max-w-7xl mx-auto mb-20">
        <div className="flex items-end justify-between border-b border-[#1a1a1a] pb-8">
          <h2 className="font-display text-white text-5xl md:text-7xl tracking-tight">
            Built Different.
          </h2>
          <span className="text-white/30 text-xs tracking-[0.3em] uppercase font-mono">
            Features / 06
          </span>
        </div>
      </div>

      {/* Feature rows */}
      <div className="max-w-7xl mx-auto">
        {features.map((feature, i) => (
          <FeatureRow key={i} feature={feature} index={i} />
        ))}
      </div>

      {/* Vapor chamber callout */}
      <VaporSection />
    </section>
  )
}

function FeatureRow({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-12 gap-4 py-10 border-b border-[#1a1a1a] group"
    >
      {/* Number */}
      <div className="col-span-1 flex items-start pt-1">
        <span className="font-mono text-white/20 text-xs tracking-widest">
          {feature.num}
        </span>
      </div>

      {/* Category */}
      <div className="col-span-2 flex items-start pt-1">
        <span className="text-white/40 text-xs uppercase tracking-[0.2em]">
          {feature.title}
        </span>
      </div>

      {/* Headline */}
      <div className="col-span-4">
        <h3
          className="font-display text-white whitespace-pre-line leading-tight"
          style={{ fontSize: 'clamp(24px, 3vw, 42px)', letterSpacing: '-0.01em' }}
        >
          {feature.headline}
        </h3>
      </div>

      {/* Detail */}
      <div className="col-span-4 flex items-center">
        <p className="text-white/40 text-sm leading-relaxed">
          {feature.detail}
        </p>
      </div>

      {/* Tag */}
      <div className="col-span-1 flex items-start justify-end pt-1">
        <span className="text-white/15 text-[10px] uppercase tracking-[0.25em] group-hover:text-white/40 transition-colors duration-500">
          {feature.tag}
        </span>
      </div>
    </motion.div>
  )
}

function VaporSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto mt-24 grid grid-cols-2 gap-12 items-center"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0a0a0a]">
        <Image
          src="/s24-internal-vapor.webp"
          alt="S24 Ultra Vapor Chamber"
          fill
          className="object-cover opacity-80 hover:opacity-100 transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <span className="font-mono text-white/30 text-[10px] tracking-[0.3em] uppercase">
            Vapor Chamber
          </span>
        </div>
      </div>

      {/* Text */}
      <div>
        <p className="font-mono text-white/20 text-xs tracking-[0.3em] uppercase mb-4">
          Thermal Engineering
        </p>
        <h3 className="font-display text-white text-4xl md:text-6xl leading-tight tracking-tight mb-6">
          Cool Under<br />Pressure.
        </h3>
        <p className="text-white/40 text-sm leading-relaxed max-w-sm">
          An enlarged vapor chamber dissipates heat across the entire chassis.
          Sustained peak performance during extended gaming, 8K recording, and
          AI processing — without throttling.
        </p>
      </div>
    </motion.div>
  )
}
