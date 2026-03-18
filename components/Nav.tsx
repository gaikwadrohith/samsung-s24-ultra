'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useEffect(() => {
    const unsub = scrollY.on('change', (v) => setScrolled(v > 60))
    return unsub
  }, [scrollY])

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex items-center justify-between"
      style={{
        background: scrolled
          ? 'rgba(0,0,0,0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid #1a1a1a' : 'none',
        transition: 'background 0.6s cubic-bezier(0.16,1,0.3,1), backdrop-filter 0.6s, border-bottom 0.6s',
      }}
    >
      <span className="font-display text-white tracking-[0.25em] text-sm">
        SAMSUNG
      </span>

      <div className="flex items-center gap-8">
        <a href="#scrolly" className="text-white/50 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors duration-300">
          Overview
        </a>
        <a href="#features" className="text-white/50 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors duration-300">
          Features
        </a>
        <a href="#specs" className="text-white/50 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors duration-300">
          Specs
        </a>
        <a
          href="#pricing"
          className="text-black bg-white text-xs tracking-[0.2em] uppercase px-5 py-2 hover:bg-white/80 transition-colors duration-300"
          style={{ letterSpacing: '0.15em' }}
        >
          Buy
        </a>
      </div>

      <span className="font-display text-white/40 tracking-[0.2em] text-xs">
        S24 ULTRA
      </span>
    </motion.nav>
  )
}
