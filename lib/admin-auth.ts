import { createHash, timingSafeEqual } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';

function digest(value: string): Buffer {
  return createHash('sha256').update(value).digest();
}

/**
 * Admin-only booking routes use the same secret as the scheduled jobs (CRON_SECRET),
 * sent as "Authorization: Bearer <secret>". Returns an error response, or null when allowed.
 */
export function requireAdminSecret(request: NextRequest): NextResponse | null {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return NextResponse.json({ success: false, error: 'Server misconfiguration: missing CRON_SECRET' }, { status: 503 });
  }
  const header = request.headers.get('authorization');
  const provided = header?.startsWith('Bearer ') ? header.slice(7) : '';
  if (!provided || !timingSafeEqual(digest(provided), digest(secret))) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  return null;
}
