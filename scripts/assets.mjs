// One-off asset generation: project screenshots to WebP, favicons and Open Graph images.
// Run with `npm run assets`. Sources live in scripts/raw (screenshots from the public
// multilingual-ai-support-agent repository).
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const out = 'public'
await mkdir(`${out}/projects`, { recursive: true })

const shot = (src, width, dest) =>
  sharp(`scripts/raw/${src}`).resize({ width }).webp({ quality: 80 }).toFile(`${out}/projects/${dest}`)

await shot('chat.png', 1440, 'support-chat-1440.webp')
await shot('chat.png', 960, 'support-chat-960.webp')
await shot('widget-mobile.png', 390, 'support-widget-390.webp')

const mark = (size, bg = '#0d1626') => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="${bg}"/>
  <path d="M14 48V16h7l11 18 11-18h7v32h-7V29l-9 15h-4l-9-15v19z" fill="#f0f1f3"/>
  <rect x="14" y="52" width="36" height="3" fill="#b46cff"/>
</svg>`

await import('node:fs/promises').then((fs) => fs.writeFile(`${out}/favicon.svg`, mark(64).trim()))
await sharp(Buffer.from(mark(32))).png().toFile(`${out}/favicon-32.png`)
await sharp(Buffer.from(mark(180))).png().toFile(`${out}/apple-touch-icon.png`)

const og = (role, line) => `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0d1626"/>
  <text x="72" y="250" font-family="Archivo, Arial Narrow, sans-serif" font-stretch="condensed" font-weight="600" font-size="150" fill="#f0f1f3">MOHAMED AMIR</text>
  <text x="72" y="390" font-family="Archivo, Arial Narrow, sans-serif" font-stretch="condensed" font-weight="600" font-size="150" fill="#f0f1f3">AMMAR</text>
  <rect x="72" y="440" width="120" height="4" fill="#b46cff"/>
  <text x="72" y="500" font-family="JetBrains Mono, Consolas, monospace" font-size="28" fill="#f0f1f3">${role}</text>
  <text x="72" y="548" font-family="Arial, sans-serif" font-size="26" fill="#a5acb5">${line}</text>
</svg>`

await sharp(Buffer.from(og('AI Engineer | Software Engineer', 'Business software and LLM agents. Sousse, Tunisia.')))
  .png()
  .toFile(`${out}/og-en.png`)
await sharp(Buffer.from(og('Ingénieur IA | Ingénieur logiciel', 'Logiciels métier et agents LLM. Sousse, Tunisie.')))
  .png()
  .toFile(`${out}/og-fr.png`)

console.log('assets written')
