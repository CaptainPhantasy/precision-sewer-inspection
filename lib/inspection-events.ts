import { COMPANY_INFO } from './constants'
import { sendGAEvent } from '@next/third-parties/google'
import { isAnalyticsEnabled } from './analytics'

type Action = 'booking_start' | 'phone_click' | 'video_review_request' | 'booking_confirmed' | 'payment_confirmed'

export function recordAction(action: Action) {
  if (!isAnalyticsEnabled()) return
  try {
    // Never include checkout parameters, form fields, or telephone numbers.
    sendGAEvent('event', action, {
      page_location: window.location.origin + window.location.pathname,
      page_referrer: document.referrer.split(/[?#]/)[0],
    })
  } catch {
    // Reporting must never interrupt the customer journey.
  }
}

export function onPhoneTap(event: MouseEvent) {
  if (/^\/(admin|technician)(\/|$)/.test(window.location.pathname)) return
  if (!(event.target instanceof Element)) return
  const phone = event.target.closest('a[href^="tel:" i]')?.getAttribute('href')
  if (phone?.replace(/\D/g, '').replace(/^1/, '') === COMPANY_INFO.phoneRaw) recordAction('phone_click')
}

const seen = new Set<string>()

export async function recordConfirmation(id: string, result: {
  success?: boolean
  reason?: string
  calendarBooked?: boolean
}) {
  if (!id || !isAnalyticsEnabled() || result?.success !== true) return
  const booked = result.reason === 'confirmed' && result.calendarBooked === true
  // The API verifies payment before returning either scheduling failure.
  const paidOnly = result.reason === 'no_appointment' || result.reason === 'conflict' || result.reason === 'expired'
  if (!booked && !paidOnly) return
  try {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(id))
    const hash = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('')
    const once = (action: Action) => {
      const key = 'psi:' + action + ':' + hash
      if (seen.has(key)) return
      seen.add(key)
      try {
        if (localStorage.getItem(key)) return
        localStorage.setItem(key, '1')
      } catch {
        // Private browsing may only allow in-memory deduplication.
      }
      recordAction(action)
    }
    once('payment_confirmed')
    if (booked) once('booking_confirmed')
  } catch {
    // Do not fall back to storing the checkout identifier.
  }
}
