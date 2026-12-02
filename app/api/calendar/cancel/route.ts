import { NextRequest, NextResponse } from 'next/server';
import { requireAdminSecret } from '@/lib/admin-auth';
import { BookingConfirmationError, cancelCalendarBooking } from '@/lib/booking-confirmation';

export const runtime = 'nodejs';
export const maxDuration = 60;

/**
 * Cancel a calendar booking by deleting the Google Calendar event.
 *
 * Two auth modes:
 * 1. Admin-initiated: Authorization header with CRON_SECRET (same secret used for cron jobs)
 * 2. Future: token-based customer cancellation (not yet implemented)
 */
export async function POST(request: NextRequest) {
  // Require authorization via CRON_SECRET for admin-initiated cancellations.
  const denied = requireAdminSecret(request);
  if (denied) return denied;

  try {
    const body = await request.json();
    const { eventId, sessionId } = body;

    if (typeof eventId !== 'string' || !eventId) {
      return NextResponse.json(
        { success: false, error: 'Missing required field: eventId' },
        { status: 400 }
      );
    }

    await cancelCalendarBooking(eventId, sessionId);

    return NextResponse.json({
      success: true,
      message: 'Booking cancelled and calendar event removed',
    });
  } catch (error) {
    console.error('Error cancelling calendar booking:', error);
    return NextResponse.json(
      { success: false, error: error instanceof BookingConfirmationError ? error.message : 'Failed to cancel booking. Please contact us directly.' },
      { status: error instanceof BookingConfirmationError ? error.status : 503 }
    );
  }
}
