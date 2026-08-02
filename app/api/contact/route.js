import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import { awsConfig } from '../../config/aws';
import { NextResponse } from 'next/server';

const sesClient = new SESClient(awsConfig);

export async function POST(request) {
  try {
    const { name, email, project, message } = await request.json();

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || 'hello@ziondigitalservices.com';
    const fromEmail = process.env.SES_FROM_EMAIL || 'noreply@ziondigitalservices.com';

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #e94560;">New Contact Form Submission</h2>
        <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Project Type:</strong> ${project || 'Not specified'}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
        </div>
        <p style="color: #666; font-size: 12px;">
          Sent from the ZDS contact form.
        </p>
      </div>
    `;

    const textBody = `New Contact Form Submission\n\nName: ${name}\nEmail: ${email}\nProject Type: ${project || 'Not specified'}\n\nMessage:\n${message}`;

    await sesClient.send(
      new SendEmailCommand({
        Source: fromEmail,
        Destination: { ToAddresses: [toEmail] },
        Message: {
          Subject: { Data: `Contact Form: ${name} - ${project || 'General'}` },
          Body: {
            Html: { Data: htmlBody },
            Text: { Data: textBody },
          },
        },
        ReplyToAddresses: [email],
      })
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    );
  }
}
