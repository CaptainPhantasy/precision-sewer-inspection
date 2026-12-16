import type { Metadata } from 'next'

// A personal confirmation page; it is not a search result.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function BookingSuccessLayout({ children }: { children: React.ReactNode }) {
  return children
}
