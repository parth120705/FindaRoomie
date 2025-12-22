const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const nodemailer = require('nodemailer');

const testEmail = async () => {
    console.log('--- Email Configuration Test ---');

    const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
    const secure = String(process.env.SMTP_SECURE || 'true').toLowerCase() === 'true';
    const port = Number(process.env.SMTP_PORT || 465);
    const user = (process.env.SMTP_USER || '').trim();
    const pass = (process.env.SMTP_PASS || '').trim();

    // Mask password for output
    const maskedPass = pass ? `${pass.substring(0, 4)}...` : '(Not Set)';

    console.log('Configuration:');
    console.log(`Host: ${host}`);
    console.log(`Port: ${port}`);
    console.log(`Secure: ${secure}`);
    console.log(`User: ${user ? user : '(Not Set)'}`);
    console.log(`Pass: ${maskedPass}`);

    if (!user || !pass) {
        console.error('❌ Error: SMTP_USER or SMTP_PASS is missing in .env');
        return;
    }

    const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
        tls: { rejectUnauthorized: false }
    });

    try {
        console.log('\n1. Verifying Connection...');
        await transporter.verify();
        console.log('✅ SMTP Connection Verified!');

        console.log('\n2. Sending Test Email...');
        const info = await transporter.sendMail({
            from: user,
            to: user, // Send to self
            subject: 'Test Email from FindaRoomie Verification',
            text: 'If you receive this, your email configuration works!'
        });
        console.log('✅ Email sent successfully!');
        console.log('Message ID:', info.messageId);
    } catch (error) {
        console.error('\n❌ Test Failed:');
        console.error(error);
    }
};

testEmail();
