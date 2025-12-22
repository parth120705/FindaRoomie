const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const nodemailer = require('nodemailer');

const testEmail = async () => {
    console.log('--- Email Config Test (Port 587) ---');

    // FORCE Port 587 settings for this test
    const host = 'smtp.gmail.com';
    const port = 587;
    const secure = false;

    const user = (process.env.SMTP_USER || '').trim();
    const pass = (process.env.SMTP_PASS || '').trim();

    console.log(`Host: ${host}`);
    console.log(`Port: ${port}`);
    console.log(`Secure: ${secure}`);
    console.log(`User: ${user}`);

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
        console.log('✅ SMTP Connection Verified on Port 587!');
    } catch (error) {
        console.error('\n❌ Test Failed:', error);
    }
};

testEmail();
