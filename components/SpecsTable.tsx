'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const specs = [
  { category: 'Display', label: 'Size', value: '6.8 inches' },
  { category: 'Display', label: 'Type', value: 'Dynamic AMOLED 2X, QHD+' },
  { category: 'Display', label: 'Resolution', value: '3088 × 1440 px' },
  { category: 'Display', label: 'Refresh Rate', value: '1–120Hz Adaptive' },
  { category: 'Display', label: 'Brightness', value: '2600 nits (peak)' },

  { category: 'Processor', label: 'Chipset', value: 'Snapdragon 8 Gen 3 for Galaxy' },
  { category: 'Processor', label: 'CPU', value: 'Octa-core, up to 3.39GHz' },
  { category: 'Processor', label: 'GPU', value: 'Adreno 750' },
  { category: 'Processor', label: 'RAM', value: '12GB LPDDR5X' },
  { category: 'Processor', label: 'Storage', value: '256GB / 512GB / 1TB' },

  { category: 'Camera', label: 'Main', value: '200MP, f/1.7, OIS, PDAF' },
  { category: 'Camera', label: 'Telephoto', value: '50MP, 5× optical, f/3.4' },
  { category: 'Camera', label: 'Telephoto', value: '10MP, 3× optical, f/2.4' },
  { category: 'Camera', label: 'Ultra-Wide', value: '12MP, f/2.2, 120°' },
  { category: 'Camera', label: 'Front', value: '12MP, f/2.2, Dual Pixel AF' },
  { category: 'Camera', label: 'Video', value: '8K @ 30fps, 4K @ 120fps' },

  { category: 'Battery', label: 'Capacity', value: '5000 mAh' },
  { category: 'Battery', label: 'Wired Charging', value: '45W Super Fast Charging' },
  { category: 'Battery', label: 'Wireless', value: 'Fast Wireless Charging 2.0' },
  { category: 'Battery', label: 'Reverse Wireless', value: 'Wireless PowerShare' },

  { category: 'Connectivity', label: 'Network', value: '5G Sub6 / mmWave' },
  { category: 'Connectivity', label: 'Wi-Fi', value: 'Wi-Fi 7 (802.11be)' },
  { category: 'Connectivity', label: 'Bluetooth', value: '5.3' },
  { category: 'Connectivity', label: 'NFC', value: 'Yes' },
  { category: 'Connectivity', label: 'USB', value: 'USB 3.2 Gen 1, Type-C' },

  { category: 'Build', label: 'Frame', value: 'Grade 2 Titanium' },
  { category: 'Build', label: 'Glass', value: 'Corning Gorilla Glass Armor' },
  { category: 'Build', label: 'IP Rating', value: 'IP68 (5m / 30min)' },
  { category: 'Build', label: 'S Pen', value: 'Integrated, 2.8ms latency' },
  { category: 'Build', label: 'Dimensions', value: '162.3 × 79.0 × 8.6mm' },
  { category: 'Build', label: 'Weight', value: '232g' },

  { category: 'Software', label: 'OS', value: 'Android 14, One UI 6.1' },
  { category: 'Software', label: 'Galaxy AI', value: 'Circle to Search, Live Translate, Generative Edit' },
  { category: 'Software', label: 'Security', value: 'Samsung Knox, Secure Folder' },
  { category: 'Software', label: 'Updates', value: '7 years OS & security updates' },
]

// Group by category
const grouped = specs.reduce((acc, spec) => {
  if (!acc[spec.category]) acc[spec.category] = []
  acc[spec.category].push(spec)
  return acc
}, {} as Record<string, typeof specs>)

export default function SpecsTable() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section
      id="specs"
      className="bg-black py-32 px-8 md:px-16 border-t border-[#1a1a1a]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 flex items-end justify-between border-b border-[#1a1a1a] pb-8"
        >
          <h2 className="font-display text-white text-5xl md:text-7xl tracking-tight">
            Tech Specs.
          </h2>
          <span className="text-white/20 text-xs tracking-[0.3em] uppercase font-mono">
            Galaxy S24 Ultra
          </span>
        </motion.div>

        {/* Spec groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {Object.entries(grouped).map(([category, items], ci) => (
            <SpecGroup
              key={category}
              category={category}
              items={items}
              delay={ci * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function SpecGroup({
  category,
  items,
  delay,
}: {
  category: string
  items: typeof specs
  delay: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className="border-b border-[#1a1a1a] py-10 pr-0 md:pr-16"
    >
      <h3 className="font-mono text-white/20 text-[10px] tracking-[0.4em] uppercase mb-6">
        {category}
      </h3>
      {items.map((spec, i) => (
        <div
          key={i}
          className="flex justify-between py-3 border-b border-[#0d0d0d] last:border-0"
        >
          <span className="text-white/40 text-xs tracking-wide">{spec.label}</span>
          <span className="text-white text-xs text-right max-w-[55%]">{spec.value}</span>
        </div>
      ))}
    </motion.div>
  )
}
