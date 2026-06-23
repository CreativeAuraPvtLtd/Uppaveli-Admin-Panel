// admin/lib/email/emailService.ts
import nodemailer from 'nodemailer';

// Create reusable transporter using Outlook SMTP
const transporter = nodemailer.createTransport({
    host: 'smtp-mail.outlook.com',
    port: 587,
    secure: false, // use TLS
    auth: {
        user: process.env.EMAIL_USER, // your outlook email
        pass: process.env.EMAIL_PASSWORD, // outlook app password
    },
});

export async function sendBookingConfirmationEmail(
    booking: any,
    user: any
) {
    const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; background-color: #f5f5f5; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; }
        .header { background: linear-gradient(135deg, #D4AF37 0%, #C5A028 100%); padding: 30px; text-align: center; color: white; }
        .content { padding: 30px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✓ Booking Confirmed!</h1>
          <p>Thank you for choosing Uppaveli Beach Hotel</p>
        </div>
        <div class="content">
          <p>Dear ${user.displayName || 'Guest'},</p>
          <p>Your booking has been successfully confirmed!</p>
          <p><strong>Check-in:</strong> ${booking.checkIn}</p>
          <p><strong>Check-out:</strong> ${booking.checkOut}</p>
          <p><strong>Room:</strong> ${booking.roomName}</p>
          <p><strong>Total:</strong> LKR ${booking.total?.toLocaleString()}</p>
        </div>
      </div>
    </body>
    </html>
  `;

    const mailOptions = {
        from: '"Uppaveli Beach Hotel" <' + process.env.EMAIL_USER + '>',
        to: booking.email || user.email,
        subject: 'Booking Confirmation - Uppaveli Beach Hotel',
        html: emailHtml,
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent:', info.messageId);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('Email error:', error);
        throw error;
    }
}
