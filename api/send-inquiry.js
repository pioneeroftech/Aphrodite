import { Resend } from 'resend';

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(404).json({ error: 'Not found' });
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY;

  if (!RESEND_API_KEY) {
    return res.status(500).json({ error: 'RESEND_API_KEY not configured' });
  }

  const { fullName, companyName, companyEmail, monthlyRevenue, message } = req.body;

  if (!fullName || !companyName || !companyEmail || !monthlyRevenue || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const resend = new Resend(RESEND_API_KEY);

  try {
    // Send email to Aphrodite
    await resend.emails.send({
      from: 'Aphrodite <onboarding@resend.dev>',
      to: 'kagastyagupta@gmail.com',
      subject: `New Aphrodite Inquiry — ${companyName}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #000; border-bottom: 1px solid #eee; padding-bottom: 10px;">
            New Aphrodite Inquiry
          </h2>
          <table style="width: 100%; margin-top: 20px;">
            <tr>
              <td style="padding: 8px 0; color: #666;">Full Name:</td>
              <td style="padding: 8px 0; font-weight: bold;">${fullName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">Company:</td>
              <td style="padding: 8px 0; font-weight: bold;">${companyName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">Email:</td>
              <td style="padding: 8px 0;"><a href="mailto:${companyEmail}">${companyEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">Monthly Revenue:</td>
              <td style="padding: 8px 0; font-weight: bold;">${monthlyRevenue}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">Message:</td>
              <td style="padding: 8px 0;">${message}</td>
            </tr>
          </table>
        </div>
      `,
    });

    // Send confirmation to user
    await resend.emails.send({
      from: 'Aphrodite <onboarding@resend.dev>',
      to: companyEmail,
      subject: 'Your Aphrodite Inquiry',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #000; border-bottom: 1px solid #eee; padding-bottom: 10px;">
            Credentials Received
          </h2>
          <p style="color: #333; line-height: 1.6;">
            Your credentials have been received. We will be in contact.
          </p>
          <p style="color: #666; font-size: 14px; margin-top: 30px;">
            — Aphrodite
          </p>
        </div>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ error: 'Failed to send email' });
  }
}
