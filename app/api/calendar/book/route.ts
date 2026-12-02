import { NextRequest, NextResponse } from 'next/server';
import { requireAdminSecret } from '@/lib/admin-auth';
import { createBookingEvent, isSlotAvailable, withCalendarBookingLock } from '@/lib/google-calendar';

export const runtime = 'nodejs';
export const maxDuration = 60;

/**
 * Add an appointment to the booking calendar without Stripe Checkout.
 *
 * Admin-only: requires "Authorization: Bearer <CRON_SECRET>", like the cancel route.
 * Customer bookings go through Stripe Checkout and /api/booking/confirm instead.
 */
export async function POST(request: NextRequest) {
  // Check the secret before reading the body or waiting for the shared booking lock.
  const denied = requireAdminSecret(request);
  if (denied) return denied;

  try {
    const body = await request.json();
    const {
      customerName,
      customerEmail,
      customerPhone,
      propertyAddress,
      serviceType,
      accessMethod,
      notes,
      startTime,
    } = body;

    // Validate required fields
    if (!customerName || !customerEmail || !customerPhone || !propertyAddress || !startTime) {
      return NextResponse.json(
        { success: false, error: 'Missing required booking information' },
        { status: 400 }
      );
    }
    if (typeof startTime !== 'string' || !Number.isFinite(Date.parse(startTime))) {
      return NextResponse.json(
        { success: false, error: 'Invalid appointment start time' },
        { status: 400 }
      );
    }

    return await withCalendarBookingLock(async () => {
      // Check and insert while holding the same lock as paid confirmations.
      const stillAvailable = await isSlotAvailable(startTime);
      if (!stillAvailable) {
        return NextResponse.json(
          {
            success: false,
            error: 'This time slot is no longer available. Please select another time.'
          },
          { status: 409 } // Conflict
        );
      }

      // Create the calendar event (marked as a booking made without Checkout)
      const eventId = await createBookingEvent({
        customerName,
        customerEmail,
        customerPhone,
        propertyAddress,
        serviceType: serviceType || 'Residential Inspection',
        accessMethod: accessMethod || 'Standard Cleanout',
        notes,
        startTime,
      });

      return NextResponse.json({
        success: true,
        eventId,
        message: 'Booking confirmed and added to calendar',
      });
    });
  } catch (error) {
    console.error('Error creating calendar booking:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create booking. Please contact us directly.'
      },
      { status: 500 }
    );
  }
}
