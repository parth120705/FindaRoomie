const nodemailer = require('nodemailer');

// Hardcode config to eliminate variable issues and force strict SSL
const config = {
  host: 'smtp.gmail.com',
  port: 465,
  secure: true, // Force SSL
  auth: process.env.SMTP_USER && process.env.SMTP_PASS ? {
    user: (process.env.SMTP_USER || '').trim(),
    pass: (process.env.SMTP_PASS || '').trim(),
  } : undefined,

  // Network settings
  family: 4, // Force IPv4 to avoid IPv6 timeouts
  logger: true,
  debug: true,

  // Aggressive timeouts for cloud environments
  connectionTimeout: 20000, // 20s
  greetingTimeout: 20000,
  socketTimeout: 20000
};

console.log('Using Explicit Config:', {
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
