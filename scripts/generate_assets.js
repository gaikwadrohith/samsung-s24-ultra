#!/usr/bin/env node
/**
 * generate_assets.js
 * Generates 120 placeholder WebP sequence frames for local development.
 * Replace with your real exploded-view render frames before production.
 *
 * Usage: node scripts/generate_assets.js
 * Requires: npm install canvas (or use sharp)
 */

const fs = require('fs')
const path = require('path')

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'sequence')

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true })
  console.log('Created /public/sequence/')
}

// Generate a minimal 1×1 transparent WebP (binary stub) per frame
// A real 1x1 transparent WebP in base64
const TRANSPARENT_WEBP_BASE64 =
  'UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoBAAEAAUAmJYgCdAEO/gHOAAD++P7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+AA=='
const webpBuffer = Buffer.from(TRANSPARENT_WEBP_BASE64, 'base64')

let created = 0
for (let i = 1; i <= 120; i++) {
  const filename = `frame_${String(i).padStart(3, '0')}.webp`
  const filepath = path.join(OUTPUT_DIR, filename)
  if (!fs.existsSync(filepath)) {
    fs.writeFileSync(filepath, webpBuffer)
    created++
  }
}

console.log(
  created > 0
    ? `✅ Created ${created} placeholder frames in /public/sequence/`
    : '✅ All 120 frames already exist in /public/sequence/'
)
console.log(
  '⚠️  Replace with your real exploded-view WebP render sequence before deploying.'
)
