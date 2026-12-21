// Converts the profile photo source (web/scripts/source/profile.png) to resized WebP in public/images.
// Re-runnable: `npm run images`. Lower `quality` for a file if it exceeds the 200 KB budget.
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const out = join(root, 'web', 'public', 'images')
mkdirSync(out, { recursive: true })

const jobs = [
  { src: 'web/scripts/source/profile.png', name: 'profile', width: 800, quality: 80 },
]

for (const j of jobs) {
  const info = await sharp(join(root, j.src))
    .resize({ width: j.width, withoutEnlargement: true })
    .webp({ quality: j.quality })
    .toFile(join(out, `${j.name}.webp`))
  console.log(`${j.name}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`)
}
