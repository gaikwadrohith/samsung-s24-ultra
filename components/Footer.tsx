'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="bg-black border-t border-[#1a1a1a] px-8 md:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Main footer row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <span className="font-display text-white tracking-[0.3em] text-2xl">
            SAMSUNG
          </span>

          <div className="flex items-center gap-8">
            <a href="#" className="text-white/30 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors duration-300">
              Privacy
            </a>
            <a href="#" className="text-white/30 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors duration-300">
              Legal
            </a>
            <a href="#" className="text-white/30 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors duration-300">
              Accessibility
            </a>
            <a href="#" className="text-white/30 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors duration-300">
              Contact
            </a>
          </div>

          <span className="font-display text-white/30 tracking-[0.15em] text-sm text-right">
            Designed for the Future.
          </span>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-[#111] pt-8">
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} Samsung Electronics Co., Ltd. All Rights Reserved.
          </p>
          <p className="text-white/20 text-xs text-right">
            Galaxy S24 Ultra · Snapdragon 8 Gen 3 for Galaxy
          </p>
        </div>
      </div>
    </footer>
  )
}
