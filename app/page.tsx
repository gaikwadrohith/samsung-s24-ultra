'use client'

import dynamic from 'next/dynamic'
import Nav from '@/components/Nav'
import FeaturesGrid from '@/components/FeaturesGrid'
import AISection from '@/components/AISection'
import CameraSection from '@/components/CameraSection'
import SPenSection from '@/components/SPenSection'
import SpecsTable from '@/components/SpecsTable'
import PricingSection from '@/components/PricingSection'
import Footer from '@/components/Footer'
import CustomCursor from '@/components/CustomCursor'
import SmoothScrolling from '@/components/SmoothScrolling'

// Canvas-heavy components — client only, no SSR
const ScrollyCanvas = dynamic(() => import('@/components/ScrollyCanvas'), {
  ssr: false,
  loading: () => (
    <div className="h-screen bg-black flex items-center justify-center">
      <span className="font-display text-white/20 tracking-[0.3em] text-xs uppercase">
        Loading
      </span>
    </div>
  ),
})

const Overlay = dynamic(() => import('@/components/Overlay'), { ssr: false })

export default function Home() {
  return (
    <SmoothScrolling>
      {/* Custom cursor — desktop only */}
      <CustomCursor />

      {/* Sticky navigation */}
      <Nav />

      {/* ① Core scroll animation (500vh) */}
      <section id="scrolly" className="relative">
        <ScrollyCanvas />
        <Overlay />
      </section>

      {/* ② Feature overview rows */}
      <FeaturesGrid />

      {/* ③ Galaxy AI deep dive */}
      <AISection />

      {/* ④ Camera system */}
      <CameraSection />

      {/* ⑤ S Pen */}
      <SPenSection />

      {/* ⑥ Full tech specs */}
      <SpecsTable />

      {/* ⑦ Pricing + CTA */}
      <PricingSection />

      {/* ⑧ Footer */}
      <Footer />
    </SmoothScrolling>
  )
}
