'use client'

import { useEffect, useRef, useState } from 'react'
import { useScroll, useMotionValueEvent } from 'framer-motion'

const TOTAL_FRAMES = 120
const FRAME_PATH = (i: number) =>
  `/sequence/frame_${String(i).padStart(3, '0')}.webp`

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<(HTMLImageElement | null)[]>([])
  const currentFrameRef = useRef(0)
  const rafRef = useRef<number | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [loadProgress, setLoadProgress] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = framesRef.current[index]

    if (!img || !img.complete || img.naturalWidth === 0 || img.naturalHeight === 0) {
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      return
    }

    const W = canvas.width
    const H = canvas.height
    const imgAspect = img.naturalWidth / img.naturalHeight
    const canvasAspect = W / H

    let sw, sh, sx, sy
    if (imgAspect > canvasAspect) {
      sh = img.naturalHeight
      sw = sh * canvasAspect
      sx = (img.naturalWidth - sw) / 2
      sy = 0
    } else {
      sw = img.naturalWidth
      sh = sw / canvasAspect
      sx = 0
      sy = (img.naturalHeight - sh) / 2
    }

    ctx.clearRect(0, 0, W, H)
    try {
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H)
    } catch {
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, W, H)
    }
  }

  useEffect(() => {
    let loadedCount = 0
    const images: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null)

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image()
      const frameIndex = i

      img.onload = () => {
        images[frameIndex] = img
        loadedCount++
        setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100))
        if (loadedCount === TOTAL_FRAMES) {
          framesRef.current = images
          setLoaded(true)
          drawFrame(0)
        }
      }

      img.onerror = () => {
        images[frameIndex] = null
        loadedCount++
        setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100))
        if (loadedCount === TOTAL_FRAMES) {
          framesRef.current = images
          setLoaded(true)
          drawFrame(0)
        }
      }

      img.src = FRAME_PATH(i + 1)
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      drawFrame(currentFrameRef.current)
    }

    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [loaded])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const targetFrame = Math.min(TOTAL_FRAMES - 1, Math.floor(latest * TOTAL_FRAMES))
    if (targetFrame === currentFrameRef.current) return
    currentFrameRef.current = targetFrame

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      drawFrame(targetFrame)
    })
  })

  return (
    <div ref={containerRef} className="relative" style={{ height: '500vh' }}>
      <div className="sticky top-0 h-screen w-screen overflow-hidden bg-black">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ background: '#000000' }}
        />

        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black z-20">
            <p className="font-display text-white/20 tracking-[0.4em] text-xs mb-6 uppercase">
              Galaxy S24 Ultra
            </p>
            <div className="w-48 h-px bg-white/10 relative overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-white transition-all duration-300"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <p className="mt-4 text-white/30 text-xs font-mono tracking-widest">
              {loadProgress}%
            </p>
          </div>
        )}

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.65) 100%)',
          }}
        />
      </div>
    </div>
  )
}
