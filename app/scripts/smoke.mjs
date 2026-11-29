// Small release smoke test. Plain node, no dependencies. Run: npm run smoke
//
// Checks:
//   1. Every relative require() and import in the app resolves to a real file, and
//      the path matches the real file name exactly (Android and Linux builds are
//      case sensitive, a Mac is not).
//   2. Every file in src/screens is imported from somewhere.
//   3. The files named in app.config.js (icon, splash, adaptive icon, notification
//      icon, favicon) exist, and the app icon is 1024 x 1024 with no alpha channel.
//   4. The card art map in src/data/partnerCardArt.js names only files that exist.
//   5. No em dash in user facing text (string literals and JSX text). Comments are ignored.
//   6. The dev only card gallery is only loaded behind __DEV__ and web.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(ROOT, 'src')
const failures = []
const fail = (msg) => failures.push(msg)
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/')

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name)
    if (fs.statSync(full).isDirectory()) walk(full, out)
    else out.push(full)
  }
  return out
}

const codeFiles = [
  ...walk(SRC).filter((f) => /\.(js|jsx|mjs)$/.test(f)),
  path.join(ROOT, 'App.jsx'),
  path.join(ROOT, 'index.js'),
]

// Exact (case sensitive) existence check, one path segment at a time.
function existsExact(p) {
  const abs = path.resolve(p)
  const { root } = path.parse(abs) // "/" on Mac and Linux, "C:\\" on Windows
  const parts = abs.slice(root.length).split(path.sep).filter(Boolean)
  let cur = root
  for (const part of parts) {
    let names
    try { names = fs.readdirSync(cur) } catch { return false }
    if (!names.includes(part)) return false
    cur = path.join(cur, part)
  }
  return true
}

const EXTS = ['', '.js', '.jsx', '.json', '.ts', '.tsx']
const PLATFORM = ['', '.web', '.native', '.ios', '.android']
function resolveRelative(spec, fromFile) {
  const base = path.resolve(path.dirname(fromFile), spec)
  const tries = []
  for (const plat of PLATFORM) for (const ext of EXTS) tries.push(base + plat + ext)
  for (const plat of PLATFORM) for (const ext of EXTS) tries.push(path.join(base, 'index' + plat + ext))
  const hit = tries.find((t) => fs.existsSync(t) && fs.statSync(t).isFile())
  if (!hit) return { ok: false, why: 'not found' }
  if (!existsExact(hit)) return { ok: false, why: 'file name case does not match' }
  return { ok: true, file: hit }
}

// Blank out comments, keep everything else.
function stripComments(src) {
  let out = ''
  let i = 0
  let state = 'code'
  let quote = ''
  while (i < src.length) {
    const c = src[i]
    const n = src[i + 1]
    if (state === 'code') {
      if (c === '/' && n === '/') { state = 'line'; i += 2; continue }
      if (c === '/' && n === '*') { state = 'block'; i += 2; continue }
      if (c === '"' || c === "'" || c === '`') { state = 'str'; quote = c }
      out += c; i++
    } else if (state === 'line') {
      if (c === '\n') { state = 'code'; out += c }
      i++
    } else if (state === 'block') {
      if (c === '*' && n === '/') { state = 'code'; i += 2; continue }
      if (c === '\n') out += c
      i++
    } else {
      // Inside a string. Plain quotes cannot span lines, so an apostrophe in JSX text ends at the newline.
      if (c === '\\') { out += c + (n ?? ''); i += 2; continue }
      if (c === quote) state = 'code'
      else if (c === '\n' && quote !== '`') state = 'code'
      out += c; i++
    }
  }
  return out
}

// ---------- 1 and 2. imports and requires ----------
const importRe = /(?:import\s+(?:[^'"()]*?\s+from\s+)?|export\s+[^'"()]*?\s+from\s+|require\(\s*|import\(\s*)(['"])(\.{1,2}\/[^'"]+)\1/g
const referenced = new Set()
let specCount = 0
for (const file of codeFiles) {
  const code = stripComments(fs.readFileSync(file, 'utf8'))
  importRe.lastIndex = 0
  let m
  while ((m = importRe.exec(code))) {
    const spec = m[2]
    specCount++
    if (/\.(json|png|jpe?g|gif|webp|ttf|otf|svg|mp3|mp4)$/i.test(spec)) {
      const full = path.resolve(path.dirname(file), spec)
      if (!fs.existsSync(full)) fail(`${rel(file)}: missing file ${spec}`)
      else if (!existsExact(full)) fail(`${rel(file)}: case does not match on disk for ${spec}`)
      continue
    }
    const r = resolveRelative(spec, file)
    if (!r.ok) fail(`${rel(file)}: cannot resolve ${spec} (${r.why})`)
    else referenced.add(r.file)
  }
}

for (const f of walk(path.join(SRC, 'screens')).filter((x) => /\.jsx?$/.test(x))) {
  if (!referenced.has(f)) fail(`${rel(f)}: screen file is not imported anywhere`)
}

// ---------- 3. app.config.js assets ----------
const require = createRequire(import.meta.url)
let config = {}
try { config = require(path.join(ROOT, 'app.config.js')) } catch (e) { fail(`app.config.js does not load: ${e.message}`) }
const configAssets = new Set()
const collect = (v) => {
  if (typeof v === 'string' && /^\.\/assets\//.test(v)) configAssets.add(v)
  else if (Array.isArray(v)) v.forEach(collect)
  else if (v && typeof v === 'object') Object.values(v).forEach(collect)
}
collect(config)
for (const a of configAssets) {
  const full = path.join(ROOT, a)
  if (!fs.existsSync(full)) fail(`app.config.js: ${a} does not exist`)
  else if (!existsExact(full)) fail(`app.config.js: ${a} case does not match on disk`)
}
if (config.icon && fs.existsSync(path.join(ROOT, config.icon))) {
  // PNG header: width and height at byte 16 and 20, colour type at byte 25 (4 and 6 have alpha).
  const buf = fs.readFileSync(path.join(ROOT, config.icon))
  const w = buf.readUInt32BE(16)
  const h = buf.readUInt32BE(20)
  if (w !== 1024 || h !== 1024) fail(`app icon is ${w} x ${h}, it must be 1024 x 1024`)
  if (buf[25] === 6 || buf[25] === 4) fail('app icon has an alpha channel, the App Store rejects that')
}

// ---------- 4. card art ----------
const artSrc = stripComments(fs.readFileSync(path.join(SRC, 'data', 'partnerCardArt.js'), 'utf8'))
const mapped = new Set([...artSrc.matchAll(/cardart\/([^'"]+)['"]/g)].map((m) => m[1]))
const artDir = path.join(ROOT, 'assets', 'cardart')
const onDisk = new Set(fs.readdirSync(artDir).filter((n) => /\.jpe?g$/i.test(n)))
for (const n of mapped) if (!onDisk.has(n)) fail(`card art map names ${n} but the file does not exist`)
for (const n of onDisk) {
  if (!mapped.has(n)) console.log(`note: assets/cardart/${n} has no entry in CARD_ART (that partner gets a plain brand colour card)`)
}

// ---------- 4b. image files are really what their name says ----------
// Android's resource compiler stops the whole build on a JPEG saved as .png (and the reverse).
function walkAssets(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name)
    if (fs.statSync(full).isDirectory()) walkAssets(full, out)
    else out.push(full)
  }
  return out
}
for (const f of walkAssets(path.join(ROOT, 'assets'))) {
  const ext = path.extname(f).toLowerCase()
  if (!['.png', '.jpg', '.jpeg'].includes(ext)) continue
  const b = fs.readFileSync(f)
  const isPng = b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47
  const isJpg = b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff
  if (ext === '.png' && !isPng) fail(`${rel(f)} is named .png but is not a PNG file (Android build fails on this)`)
  if ((ext === '.jpg' || ext === '.jpeg') && !isJpg) fail(`${rel(f)} is named ${ext} but is not a JPEG file (Android build fails on this)`)
}

// ---------- 5. em dash in user facing text ----------
const EM = '—'
for (const file of codeFiles) {
  if (rel(file).startsWith('src/dev/')) continue
  stripComments(fs.readFileSync(file, 'utf8')).split('\n').forEach((line, idx) => {
    if (line.includes(EM)) fail(`em dash in user facing text: ${rel(file)}:${idx + 1}: ${line.trim().slice(0, 90)}`)
  })
}

// ---------- 6. dev gallery guard ----------
const appSrc = fs.readFileSync(path.join(ROOT, 'App.jsx'), 'utf8')
if (!/__DEV__\s*&&\s*Platform\.OS\s*===\s*'web'\s*\)\s*\?\s*require\('\.\/src\/dev\/CardGallery'\)/.test(appSrc)) {
  fail('App.jsx: CardGallery must only load when __DEV__ and web')
}
for (const file of codeFiles) {
  if (file.endsWith('App.jsx')) continue
  if (/dev\/CardGallery/.test(stripComments(fs.readFileSync(file, 'utf8')))) fail(`${rel(file)}: loads dev/CardGallery`)
}

// ---------- result ----------
console.log(`checked ${codeFiles.length} source files, ${specCount} relative imports, ${mapped.size} card art entries, ${configAssets.size} config assets`)
if (failures.length) {
  console.error(`\nSMOKE FAILED (${failures.length})`)
  failures.slice(0, 60).forEach((f) => console.error(' - ' + f))
  if (failures.length > 60) console.error(` ... and ${failures.length - 60} more`)
  process.exit(1)
}
console.log('SMOKE PASSED')
