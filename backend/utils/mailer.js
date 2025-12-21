const nodemailer = require('nodemailer');


const host = (process.env.SMTP_HOST || '').trim();
const isGmail = host === 'smtp.gmail.com';

const config = {
  ...(isGmail ? { service: 'gmail' } : {
    host: host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || '').toLowerCase() === 'true' || Number(process.env.SMTP_PORT) === 465,
  }),
  auth: process.env.SMTP_USER && process.env.SMTP_PASS ? {
    user: (process.env.SMTP_USER || '').trim(),
    pass: (process.env.SMTP_PASS || '').trim(),
  } : undefined,
  family: 4, // Force IPv4
  logger: true,
  debug: true,
  connectionTimeout: 10000,
  greetingTimeout: 5000,
  socketTimeout: 10000
};

console.log('Nodemailer Config:', {
  service: config.service,
  host: config.host,
  port: config.port,
  secure: config.secure,
  user: config.auth?.user ? 'Set' : 'Missing',
  family: 4
});

const transporter = nodemailer.createTransport(config);

async function sendMail({ to, subject, text, html, from }) {
  if (!to) throw new Error('sendMail: "to" is required');
  const mailFrom = from || process.env.EMAIL_FROM || process.env.SMTP_USER;

  const mailOptions = {
    from: mailFrom,
    to,
    subject,
    text,
    html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    return info;
  } catch (err) {
    // Do not throw to avoid breaking primary flow
    console.error('Failed to send email:', err?.message || err);
    return null;
  }
}

module.exports = { sendMail };
