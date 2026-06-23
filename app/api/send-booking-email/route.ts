// admin/app/api/send-booking-email/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { sendBookingConfirmationEmail } from '@/lib/email/emailService';

export async function POST(request: NextRequest) {
    try {
        const { booking, user } = await request.json();

        // Send the email
        const result = await sendBookingConfirmationEmail(booking, user);

        return NextResponse.json({
            success: true,
            messageId: result.messageId
        });
    } catch (error: any) {
        console.error('Error sending email:', error);
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}
