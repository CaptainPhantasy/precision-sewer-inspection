#!/usr/bin/env node
// Tells IndexNow (Bing, and the engines that share it) which production URLs to
// recrawl. Run it after a production release that changed public pages:
//
//   node scripts/indexnow-submit.mjs            submit every sitemap URL
//   node scripts/indexnow-submit.mjs /pricing   submit only the listed paths
//   node scripts/indexnow-submit.mjs --dry-run  print the request, send nothing
//
// The key is public by design: IndexNow proves ownership by reading
// https://precisionsewerinspections.com/<key>.txt, which lives in public/.
const HOST = 'precisionsewerinspections.com'
const KEY = '6861076b3236436efcecb5e042b48de3'
const ORIGIN = `https://${HOST}`

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const paths = args.filter((arg) => arg.startsWith('/'))

const keyFile = await fetch(`${ORIGIN}/${KEY}.txt`)
if (keyFile.status !== 200 || (await keyFile.text()).trim() !== KEY) {
  console.error(`Key file is not live at ${ORIGIN}/${KEY}.txt (status ${keyFile.status}). Release it to production first.`)
  process.exit(1)
}

let urlList = paths.map((path) => `${ORIGIN}${path === '/' ? '' : path}`)
if (!urlList.length) {
  const sitemap = await (await fetch(`${ORIGIN}/sitemap.xml`)).text()
  urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
}
if (!urlList.length) { console.error('No URLs to submit.'); process.exit(1) }

const body = { host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList }
console.log(`${dryRun ? 'Would submit' : 'Submitting'} ${urlList.length} URLs:`)
urlList.forEach((url) => console.log(`  ${url}`))
if (dryRun) process.exit(0)

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
})
// 200 = received, 202 = received and key validation pending.
console.log(`IndexNow responded ${response.status} ${response.statusText}`)
process.exit(response.status === 200 || response.status === 202 ? 0 : 1)
