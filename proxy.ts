import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const CANONICAL_ORIGIN = 'https://precisionsewerinspections.com'

// Production aliases that serve a second, indexable copy of the site. Pages on
// them redirect to the canonical domain. API routes are left alone so that
// webhooks, scheduled jobs and sign-in callbacks addressed to an alias keep working.
const DUPLICATE_HOSTS = new Set([
  'nextjsspace-peach.vercel.app',
  'precisionsewerinspectionwebsite-legacy-floydslabs.vercel.app',
  'precisionsewerinspectionwebsite-git-main-legacy-floydslabs.vercel.app',
])

export function proxy(request: NextRequest) {
  const host = (request.headers.get('host') || '').toLowerCase()

  if (DUPLICATE_HOSTS.has(host) && !request.nextUrl.pathname.startsWith('/api/')) {
    const canonicalUrl = new URL(CANONICAL_ORIGIN)
    canonicalUrl.pathname = request.nextUrl.pathname
    canonicalUrl.search = request.nextUrl.search
    return NextResponse.redirect(canonicalUrl.toString(), 308)
  }
  
  // Handle www → non-www redirect for SEO consistency
  if (host.startsWith('www.')) {
    // Use the public Host authority; request.url can contain the internal
    // Next.js server port when the proxy runs in the Node runtime.
    const newUrl = new URL(`https://${host.slice(4)}`)
    newUrl.pathname = request.nextUrl.pathname
    newUrl.search = request.nextUrl.search
    return NextResponse.redirect(newUrl.toString(), 301)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    // Match all request paths except static files
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff|woff2|ttf|eot)$).*)',
  ],
}
