#!/usr/bin/env node
// Search-surface regression guard.
//
//   node scripts/seo-snapshot.mjs capture <baseUrl> <out.json> [--paths <baseline.json>]
//   node scripts/seo-snapshot.mjs compare <baseline.json> <candidate.json>
//   node scripts/seo-snapshot.mjs bots <baseUrl> [path ...]
//
// capture  Reads <baseUrl>/sitemap.xml (or the paths of an earlier snapshot) and
//          records what a crawler receives for each public page: status, title,
//          description, canonical, robots, Open Graph, headings, every JSON-LD
//          block, visible main-content text and internal links, plus the exact
//          bodies of robots.txt, llms.txt and sitemap.xml.
// compare  Fails when anything a search engine or AI crawler already reads has
//          changed or disappeared. Additions (new pages, new JSON-LD blocks, new
//          links) are listed and allowed.
// bots     Confirms the title, description and canonical arrive inside <head> for
//          crawlers that do not run JavaScript.
//
// It only issues GET requests. It never submits a form or creates a record.
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'

const PRODUCTION_ORIGIN = 'https://precisionsewerinspections.com'
const PLAIN_FILES = ['/robots.txt', '/llms.txt', '/sitemap.xml']
const USER_AGENT = 'PSI-SEO-Snapshot/1.0 (+https://precisionsewerinspections.com)'
const CRAWLER_AGENTS = {
  GPTBot: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)',
  'OAI-SearchBot': 'Mozilla/5.0 (compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot)',
  ClaudeBot: 'Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)',
  PerplexityBot: 'Mozilla/5.0 (compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)',
  bingbot: 'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)',
}

const sha = (value) => createHash('sha256').update(value).digest('hex').slice(0, 16)
const decode = (value) => value
  .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
  .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
const squash = (value) => decode(value.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
const first = (html, pattern) => decode((html.match(pattern) || [])[1] || '')

/** Sort keys so the same structured data always produces the same fingerprint. */
function stable(value) {
  if (Array.isArray(value)) return value.map(stable)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]))
  }
  return value
}

function schemaTypes(value, found = new Set()) {
  if (Array.isArray(value)) value.forEach((item) => schemaTypes(item, found))
  else if (value && typeof value === 'object') {
    if (value['@type']) [].concat(value['@type']).forEach((type) => found.add(type))
    Object.values(value).forEach((item) => schemaTypes(item, found))
  }
  return found
}

/** A page served from a preview or local host is compared as if it were production. */
function normalizeOrigin(text, origin) {
  return origin === PRODUCTION_ORIGIN ? text : text.split(origin).join(PRODUCTION_ORIGIN)
}

async function get(url, userAgent = USER_AGENT) {
  const response = await fetch(url, { redirect: 'manual', headers: { 'user-agent': userAgent } })
  return { status: response.status, location: response.headers.get('location') || '', body: await response.text() }
}

function describePage(html) {
  const main = (html.match(/<main[^>]*>([\s\S]*)<\/main>/) || [null, html])[1]
  const text = squash(main.replace(/<(script|style|noscript|template)[^>]*>[\s\S]*?<\/\1>/g, ' '))
  const jsonLd = []
  for (const [, raw] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(raw)
      jsonLd.push({ sha: sha(JSON.stringify(stable(data))), types: [...schemaTypes(data)].sort() })
    } catch {
      jsonLd.push({ sha: 'INVALID', types: ['INVALID'] })
    }
  }
  return {
    title: first(html, /<title>([\s\S]*?)<\/title>/),
    description: first(html, /<meta name="description" content="([^"]*)"/),
    canonical: first(html, /<link rel="canonical" href="([^"]*)"/),
    robots: first(html, /<meta name="robots" content="([^"]*)"/),
    ogTitle: first(html, /<meta property="og:title" content="([^"]*)"/),
    ogDescription: first(html, /<meta property="og:description" content="([^"]*)"/),
    ogUrl: first(html, /<meta property="og:url" content="([^"]*)"/),
    ogImage: first(html, /<meta property="og:image" content="([^"]*)"/),
    lang: first(html, /<html[^>]*\slang="([^"]*)"/),
    h1: [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) => squash(match[1])),
    h2: [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) => squash(match[1])),
    jsonLd,
    words: text ? text.split(' ').length : 0,
    textSha: sha(text),
    links: [...new Set([...html.matchAll(/href="(\/[^"#?]*)/g)].map((match) => match[1]))].sort(),
  }
}

async function capture(baseUrl, outFile, pathsFrom) {
  const origin = baseUrl.replace(/\/$/, '')
  const sitemap = await get(`${origin}/sitemap.xml`)
  let paths
  if (pathsFrom) {
    paths = Object.keys(JSON.parse(readFileSync(pathsFrom, 'utf8')).pages)
  } else {
    if (sitemap.status !== 200) throw new Error(`sitemap.xml returned ${sitemap.status}`)
    paths = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => new URL(loc).pathname)
  }
  const pages = {}
  for (const path of paths) {
    const { status, location, body } = await get(`${origin}${path === '/' ? '/' : path}`)
    pages[path] = { status, location: normalizeOrigin(location, origin), ...describePage(normalizeOrigin(body, origin)) }
    console.log(`${status} ${path} | ${pages[path].title.slice(0, 60)} | ${pages[path].words} words | ${pages[path].jsonLd.length} JSON-LD`)
  }
  const files = {}
  for (const path of PLAIN_FILES) {
    const { status, body } = await get(`${origin}${path}`)
    const text = normalizeOrigin(body, origin)
    // Sitemap dates come from the database; keep the URL list comparable without them.
    const comparable = path === '/sitemap.xml' ? [...text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort().join('\n') : text
    files[path] = { status, sha: sha(comparable), bytes: text.length, body: comparable }
  }
  const snapshot = { origin, capturedAt: new Date().toISOString(), pages, files }
  writeFileSync(outFile, `${JSON.stringify(snapshot, null, 1)}\n`)
  console.log(`\nSaved ${Object.keys(pages).length} pages and ${PLAIN_FILES.length} files to ${outFile}`)
}

function compare(baselineFile, candidateFile) {
  const baseline = JSON.parse(readFileSync(baselineFile, 'utf8'))
  const candidate = JSON.parse(readFileSync(candidateFile, 'utf8'))
  const regressions = []
  const additions = []
  const exact = ['status', 'location', 'title', 'description', 'canonical', 'robots', 'ogTitle', 'ogDescription', 'ogUrl', 'ogImage', 'lang', 'textSha']

  for (const [path, before] of Object.entries(baseline.pages)) {
    const after = candidate.pages[path]
    if (!after) { regressions.push(`${path}: page missing from candidate`); continue }
    for (const field of exact) {
      if (before[field] !== after[field]) regressions.push(`${path}: ${field} changed\n      was: ${before[field]}\n      now: ${after[field]}`)
    }
    for (const field of ['h1', 'h2']) {
      if (JSON.stringify(before[field]) !== JSON.stringify(after[field])) regressions.push(`${path}: ${field} headings changed`)
    }
    const afterBlocks = new Set(after.jsonLd.map((block) => block.sha))
    for (const block of before.jsonLd) {
      if (!afterBlocks.has(block.sha)) regressions.push(`${path}: existing JSON-LD block changed or removed (${block.types.join(', ')})`)
    }
    const beforeBlocks = new Set(before.jsonLd.map((block) => block.sha))
    for (const block of after.jsonLd) {
      if (block.sha === 'INVALID') regressions.push(`${path}: candidate has unparseable JSON-LD`)
      else if (!beforeBlocks.has(block.sha)) additions.push(`${path}: new JSON-LD block (${block.types.join(', ')})`)
    }
    const afterLinks = new Set(after.links)
    for (const link of before.links) {
      if (!afterLinks.has(link) && !link.startsWith('/_next/')) regressions.push(`${path}: internal link removed: ${link}`)
    }
    for (const link of after.links) {
      if (!before.links.includes(link) && !link.startsWith('/_next/')) additions.push(`${path}: new internal link ${link}`)
    }
  }
  for (const path of Object.keys(candidate.pages)) {
    if (!baseline.pages[path]) additions.push(`${path}: new page`)
  }
  for (const [path, before] of Object.entries(baseline.files)) {
    const after = candidate.files[path]
    if (!after || after.status !== before.status || after.sha !== before.sha) regressions.push(`${path}: content changed (was ${before.sha}, now ${after ? after.sha : 'missing'})`)
  }

  console.log(`Baseline:  ${baseline.origin} captured ${baseline.capturedAt}`)
  console.log(`Candidate: ${candidate.origin} captured ${candidate.capturedAt}`)
  console.log(`Pages compared: ${Object.keys(baseline.pages).length}`)
  console.log(`\nAdditions (${additions.length}):`)
  additions.forEach((line) => console.log(`  + ${line}`))
  console.log(`\nRegressions (${regressions.length}):`)
  regressions.forEach((line) => console.log(`  - ${line}`))
  console.log(regressions.length ? '\nFAIL: the existing search surface changed.' : '\nPASS: every existing page, tag, heading, text block, link, JSON-LD block and crawler file is unchanged.')
  process.exitCode = regressions.length ? 1 : 0
}

async function bots(baseUrl, paths) {
  const origin = baseUrl.replace(/\/$/, '')
  let failures = 0
  for (const path of paths.length ? paths : ['/', '/pricing', '/sewer-inspection/indianapolis-in']) {
    for (const [name, agent] of Object.entries(CRAWLER_AGENTS)) {
      const { status, body } = await get(`${origin}${path}`, agent)
      const headEnd = body.indexOf('</head>')
      const inHead = (tag) => { const at = body.indexOf(tag); return at > -1 && at < headEnd }
      const ok = status === 200 && inHead('<title>') && inHead('name="description"') && inHead('rel="canonical"')
      if (!ok) failures += 1
      console.log(`${ok ? 'ok  ' : 'FAIL'} ${name.padEnd(14)} ${path} status ${status}, title/description/canonical ${ok ? 'inside' : 'not all inside'} <head>`)
    }
  }
  process.exitCode = failures ? 1 : 0
}

const [command, ...rest] = process.argv.slice(2)
if (command === 'capture' && rest.length >= 2) {
  const flag = rest.indexOf('--paths')
  await capture(rest[0], rest[1], flag > -1 ? rest[flag + 1] : undefined)
} else if (command === 'compare' && rest.length === 2) {
  compare(rest[0], rest[1])
} else if (command === 'bots' && rest.length >= 1) {
  await bots(rest[0], rest.slice(1))
} else {
  console.error('Usage:\n  seo-snapshot.mjs capture <baseUrl> <out.json> [--paths <baseline.json>]\n  seo-snapshot.mjs compare <baseline.json> <candidate.json>\n  seo-snapshot.mjs bots <baseUrl> [path ...]')
  process.exitCode = 2
}
