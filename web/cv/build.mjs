// Builds the CV as PDF (ID + EN). Usage: npm run cv (see cv/README.md)
// Public build (no phone, +portfolio email) -> public/cv/. Apply build (phone, real email) -> out dir given by CV_APPLY_DIR.
import { writeFileSync, mkdirSync, rmSync, existsSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join, resolve, dirname } from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { content } from './content.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const css = `
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font:10pt/1.5 'Segoe UI',Arial,sans-serif;color:#1c2330;width:210mm;height:297mm;padding:13mm 15mm;overflow:hidden}
header{border-bottom:2.2px solid #2546e6;padding-bottom:3.5mm;margin-bottom:4mm}
h1{font-size:22pt;line-height:1.1;letter-spacing:-.3px;color:#0f1626}
.title{font-size:11.5pt;font-weight:600;color:#2546e6;margin:1mm 0 2mm}
.contact a{color:inherit;text-decoration:none}.contact{font-size:8.8pt;color:#4a5568}.contact span+span:before{content:'  ·  ';color:#9aa5b8}
section{margin-top:3.8mm}
h2{font-size:8.6pt;letter-spacing:1.6px;text-transform:uppercase;color:#2546e6;border-bottom:.8px solid #d5dbe8;padding-bottom:.8mm;margin-bottom:2mm}
p{color:#2a3345}
.job{margin-bottom:2.6mm}.row{display:flex;justify-content:space-between;align-items:baseline}
.role{font-weight:700;font-size:10.4pt}.period{font-size:8.8pt;color:#4a5568;white-space:nowrap}
.org{color:#4a5568;font-size:9pt;margin-bottom:.8mm}
ul{padding-left:4.2mm}li{margin-bottom:.7mm;color:#2a3345}li::marker{color:#2546e6}
.kv{display:flex;gap:3mm;margin-bottom:1mm}.kv b{min-width:37mm;flex:none}.kv span{color:#2a3345}
.edu{display:flex;justify-content:space-between;margin-bottom:.8mm}.edu small{color:#4a5568;font-size:8.8pt}
`

function html(c, v) {
  const href = (x) => (x === v.email ? `mailto:${x}` : x === v.phone ? `tel:${x.replace(/[^+\d]/g, '')}` : /^[\w.-]+\.\w+(\/|$)/.test(x) ? `https://${x}` : null)
  const contact = [c.location, v.phone, v.email, c.web, c.github, c.linkedin].filter(Boolean).map((x) => (href(x) ? `<span><a href="${href(x)}">${esc(x)}</a></span>` : `<span>${esc(x)}</span>`)).join('')
  const L = c.labels
  return `<!doctype html><html lang="${c.lang}"><meta charset="utf-8"><title>CV – ${c.name}</title><style>${css}</style><body>
<header><h1>${c.name}</h1><div class="title">${c.title}</div><div class="contact">${contact}</div></header>
<section><h2>${L.profile}</h2><p>${esc(c.profile)}</p></section>
<section><h2>${L.experience}</h2>${c.experience.map((e) => `<div class="job"><div class="row"><span class="role">${esc(e.role)}</span><span class="period">${e.period}</span></div><div class="org">${esc(e.org)}</div><ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div>`).join('')}</section>
<section><h2>${L.skills}</h2>${c.skills.map(([k, s]) => `<div class="kv"><b>${k}</b><span>${esc(s)}</span></div>`).join('')}</section>
<section><h2>${L.portfolio}</h2>${c.portfolio.map(([k, s]) => `<div class="kv"><b>${k}</b><span>${esc(s)}</span></div>`).join('')}</section>
<section><h2>${L.education}</h2>${c.education.map(([a, b, p]) => `<div class="edu"><span><b>${esc(a)}</b> · <small>${esc(b)}</small></span><small>${p}</small></div>`).join('')}</section>
</body></html>`
}

const variants = {
  public: { dir: join(root, 'public', 'cv'), email: 'mfajarramadhan211+portfolio@gmail.com' },
  apply: { dir: process.env.CV_APPLY_DIR, email: 'mfajarramadhan211@gmail.com', phone: process.env.CV_PHONE },
}
const tmp = join(tmpdir(), 'cv-build'); mkdirSync(tmp, { recursive: true })
for (const [name, v] of Object.entries(variants)) {
  if (!v.dir || (name === 'apply' && !v.phone)) { console.log(`skip ${name} (set CV_APPLY_DIR and CV_PHONE)`); continue }
  mkdirSync(v.dir, { recursive: true })
  for (const lang of ['id', 'en']) {
    const f = join(tmp, `${name}-${lang}.html`)
    writeFileSync(f, html(content[lang], v)); if (process.env.CV_KEEP_HTML) writeFileSync(join(process.env.CV_KEEP_HTML, `${name}-${lang}.html`), html(content[lang], v))
    const out = join(v.dir, `CV-Muhamad-Fajar-Ramadhan-${lang.toUpperCase()}.pdf`)
    rmSync(out, { force: true })
    execFileSync(edge, ['--headless=new', '--disable-gpu', `--user-data-dir=${join(tmp, 'profile')}`, '--no-pdf-header-footer', `--print-to-pdf=${out}`, pathToFileURL(f).href], { stdio: 'ignore' })
    for (let i = 0; i < 100 && !(existsSync(out) && statSync(out).size > 0); i++) await new Promise((r) => setTimeout(r, 100))
    if (!existsSync(out)) throw new Error('PDF not written: ' + out)
    console.log('wrote', out)
  }
}
await new Promise((r) => setTimeout(r, 1500))
try { rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }) } catch { /* temp only */ }
