import { Resend } from 'resend';
import { createServer } from 'node:http';

const PORT = 3001;
const RESEND_API_KEY = process.env.RESEND_API_KEY;

const server = createServer(async (req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.method === 'POST' && req.url === '/api/send-inquiry') {
    try {
      let body = '';
      req.on('data', chunk => body += chunk);
      req.on('end', async () => {
        if (!RESEND_API_KEY) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'RESEND_API_KEY not configured' }));
          return;
        }

        const data = JSON.parse(body);
        const { fullName, companyName, companyEmail, monthlyRevenue, message } = data;

        if (!fullName || !companyName || !companyEmail || !monthlyRevenue || !message) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Missing required fields' }));
          return;
        }

        const resend = new Resend(RESEND_API_KEY);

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

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true }));
      });
    } catch (error) {
      console.error('Error:', error);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Failed to send email' }));
    }
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(PORT, () => {
  console.log(`API server running on port ${PORT}`);
});
