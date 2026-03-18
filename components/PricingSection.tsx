'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

const variants = [
  {
    storage: '256GB',
    price: '$1,299',
    monthlyPrice: '$54.13/mo',
    note: 'Base model',
    colors: ['Titanium Gray', 'Titanium Black', 'Titanium Violet', 'Titanium Yellow'],
  },
  {
    storage: '512GB',
    price: '$1,419',
    monthlyPrice: '$59.13/mo',
    note: 'Most popular',
    colors: ['Titanium Gray', 'Titanium Black', 'Titanium Violet', 'Titanium Yellow'],
    popular: true,
  },
  {
    storage: '1TB',
    price: '$1,659',
    monthlyPrice: '$69.13/mo',
    note: 'Ultimate',
    colors: ['Titanium Gray', 'Titanium Black'],
  },
]

export default function PricingSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [selected, setSelected] = useState(1)

  return (
    <section
      id="pricing"
      className="bg-black py-32 px-8 md:px-16 border-t border-[#1a1a1a]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <p className="font-mono text-white/20 text-xs tracking-[0.4em] uppercase mb-4">
            Starting from
          </p>
          <h2 className="font-display text-white leading-none tracking-tight"
            style={{ fontSize: 'clamp(60px, 10vw, 140px)' }}>
            $1,299.
          </h2>
          <p className="text-white/30 mt-4 text-sm">
            Or from $54.13/mo. for 24 mo. with Samsung Financing†
          </p>
        </motion.div>

        {/* Device image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center mb-16"
        >
          <div className="relative w-40 h-72 md:w-56 md:h-96">
            <Image
              src="/s24-titanium-back.webp"
              alt="Samsung Galaxy S24 Ultra Titanium Gray"
              fill
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </motion.div>

        {/* Storage variants */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
          {variants.map((v, i) => (
            <motion.button
              key={i}
              onClick={() => setSelected(i)}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`relative p-6 text-left border transition-all duration-500 ${
                selected === i
                  ? 'border-white bg-white/5'
                  : 'border-[#1a1a1a] hover:border-white/30'
              }`}
            >
              {v.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] tracking-[0.25em] uppercase px-3 py-1 font-medium">
                  Popular
                </div>
              )}
              <div className="font-display text-white text-3xl tracking-tight">
                {v.storage}
              </div>
              <div className="mt-3 text-white text-lg font-light">{v.price}</div>
              <div className="mt-1 text-white/30 text-xs">{v.monthlyPrice}</div>
              <div className="mt-4 text-white/20 text-[10px] tracking-[0.2em] uppercase">
                {v.note}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Colors */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex justify-center gap-3 mb-12"
        >
          {variants[selected].colors.map((color, i) => (
            <div key={i} className="text-center">
              <div
                className="w-6 h-6 rounded-full border border-white/20 mx-auto mb-1"
                style={{
                  background:
                    color === 'Titanium Gray'
                      ? '#8a8a8a'
                      : color === 'Titanium Black'
                      ? '#1a1a1a'
                      : color === 'Titanium Violet'
                      ? '#6b5b7b'
                      : '#d4b44a',
                }}
              />
              <span className="text-white/20 text-[9px] tracking-wide whitespace-nowrap">
                {color.replace('Titanium ', '')}
              </span>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button className="bg-white text-black font-medium text-sm tracking-[0.15em] uppercase px-12 py-4 rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
            Buy Now
          </button>
          <button className="border border-[#333] text-white/60 hover:text-white hover:border-white/50 text-sm tracking-[0.15em] uppercase px-12 py-4 rounded-full transition-all duration-300">
            Learn More
          </button>
        </motion.div>

        {/* Fine print */}
        <p className="text-center text-white/15 text-xs mt-8 max-w-md mx-auto leading-relaxed">
          †Samsung Financing is subject to credit approval. Taxes and shipping not included.
          Trade-in credit may apply. See samsung.com for full terms.
        </p>
      </div>
    </section>
  )
}
