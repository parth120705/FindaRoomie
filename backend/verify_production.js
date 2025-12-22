const path = require('path');
// Simulate Render Environment
process.env.NODE_ENV = 'production';
process.env.PORT = '10000'; // Render often uses 10000
require('dotenv').config({ path: path.join(__dirname, '.env') });

const { verifySmtp } = require('./utils/mailer');

console.log('--- Production Simulation Test ---');
console.log(`Mocking Render Environment:`);
console.log(`NODE_ENV: ${process.env.NODE_ENV}`);
console.log(`PORT: ${process.env.PORT}`);

async function runCheck() {
    console.log('\nRunning verifySmtp() with production settings...');
    const result = await verifySmtp();

    if (result) {
        console.log('\n✅ PASSED: Mail system is ready for Render deployment.');
    } else {
        console.log('\n❌ FAILED: Mail system verification failed.');
        process.exit(1);
    }
}

runCheck();
