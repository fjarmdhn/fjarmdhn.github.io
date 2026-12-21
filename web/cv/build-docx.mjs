// Builds the apply CV as Word (.docx, ID + EN) from cv/content.mjs. Includes phone + real email, so it is never written inside the repo.
// Usage: CV_APPLY_DIR="C:/path/out" CV_PHONE="+62 812-xxxx-xxxx" npm run cv:docx  (see cv/README.md)
import { writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { Document, Packer, Paragraph, TextRun, ExternalHyperlink, TabStopType, BorderStyle, LevelFormat, convertMillimetersToTwip as mm } from 'docx'
import { content } from './content.mjs'

const dir = process.env.CV_APPLY_DIR
const phone = process.env.CV_PHONE
if (!dir || !phone) { console.log('skip (set CV_APPLY_DIR and CV_PHONE)'); process.exit(0) }
const email = 'mfajarramadhan211@gmail.com'

const FONT = 'Calibri'
const BLUE = '2546E6', INK = '1C2330', BODY = '2A3345', MUTED = '4A5568'
const run = (text, o = {}) => new TextRun({ text, font: FONT, size: 20, color: BODY, ...o }) // size = half-points
const RIGHT = mm(210 - 2 * 15) // text width in twips
const url = (x) => (x === email ? `mailto:${x}` : x === phone ? `tel:${x.replace(/[^+\d]/g, '')}` : /^[\w.-]+\.\w+(\/|$)/.test(x) ? `https://${x}` : null)

function contactLine(c) {
  const items = [c.location, phone, email, c.web, c.github, c.linkedin]
  const kids = []
  items.forEach((x, i) => {
    if (i) kids.push(run('  ·  ', { size: 18, color: '9AA5B8' }))
    const link = url(x)
    const t = run(x, { size: 18, color: MUTED })
    kids.push(link ? new ExternalHyperlink({ link, children: [t] }) : t)
  })
  return new Paragraph({ children: kids, spacing: { after: 0 }, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: BLUE, space: 6 } } })
}

const heading = (text) =>
  new Paragraph({
    keepNext: true,
    spacing: { before: 200, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: 'D5DBE8', space: 2 } },
    children: [run(text.toUpperCase(), { size: 17, bold: true, color: BLUE, characterSpacing: 30 })],
  })

const withTab = (left, right, o = {}) =>
  new Paragraph({ tabStops: [{ type: TabStopType.RIGHT, position: RIGHT }], keepNext: o.keepNext, spacing: { after: o.after ?? 0 }, children: [...left, run('\t'), run(right, { size: 17, color: MUTED })] })

const kv = (k, v) =>
  new Paragraph({ indent: { left: mm(37), hanging: mm(37) }, tabStops: [{ type: TabStopType.LEFT, position: mm(37) }], spacing: { after: 30 }, children: [run(k, { bold: true, color: INK }), run('\t'), run(v)] })

function build(c) {
  const L = c.labels
  const kids = [
    new Paragraph({ spacing: { after: 0 }, children: [run(c.name, { size: 44, bold: true, color: '0F1626' })] }),
    new Paragraph({ spacing: { before: 20, after: 60 }, children: [run(c.title, { size: 23, bold: true, color: BLUE })] }),
    contactLine(c),
    heading(L.profile),
    new Paragraph({ spacing: { after: 0 }, children: [run(c.profile)] }),
    heading(L.experience),
  ]
  c.experience.forEach((e, i) => {
    kids.push(withTab([run(e.role, { bold: true, size: 21, color: INK })], e.period, { keepNext: true }))
    kids.push(new Paragraph({ keepNext: true, spacing: { after: 30 }, children: [run(e.org, { size: 18, color: MUTED })] }))
    e.bullets.forEach((b, j) =>
      kids.push(new Paragraph({ numbering: { reference: 'bul', level: 0 }, spacing: { after: j === e.bullets.length - 1 && i < c.experience.length - 1 ? 100 : 30 }, children: [run(b)] })),
    )
  })
  kids.push(heading(L.skills), ...c.skills.map(([k, s]) => kv(k, s)))
  kids.push(heading(L.portfolio), ...c.portfolio.map(([k, s]) => kv(k, s)))
  kids.push(heading(L.education), ...c.education.map(([a, b, p]) => withTab([run(a, { bold: true, color: INK }), run(' · ' + b, { size: 18, color: MUTED })], p, { after: 30 })))

  return new Document({
    creator: c.name,
    title: `CV – ${c.name}`,
    numbering: {
      config: [{ reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: 'left', style: { run: { color: BLUE }, paragraph: { indent: { left: mm(5), hanging: mm(4) } } } }] }],
    },
    sections: [{ properties: { page: { size: { width: mm(210), height: mm(297) }, margin: { top: mm(13), bottom: mm(13), left: mm(15), right: mm(15) } } }, children: kids }],
  })
}

mkdirSync(dir, { recursive: true })
for (const lang of ['id', 'en']) {
  const out = join(dir, `CV-Muhamad-Fajar-Ramadhan-${lang.toUpperCase()}.docx`)
  writeFileSync(out, await Packer.toBuffer(build(content[lang])))
  console.log('wrote', out)
}
