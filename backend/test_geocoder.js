const NodeGeocoder = require('node-geocoder');

const options = {
    provider: 'openstreetmap'
};

const geocoder = NodeGeocoder(options);

async function testGeocode() {
    console.log('Testing Geocoding...');

    const address = 'Connaught Place, New Delhi, India';
    console.log(`Looking up: ${address}`);

    try {
        const res = await geocoder.geocode(address);
        console.log('Result:', JSON.stringify(res, null, 2));

        if (res.length > 0) {
            console.log('✅ Geocoding works!');
        } else {
            console.log('❌ Geocoding returned 0 results.');
        }
    } catch (err) {
        console.error('❌ Error:', err);
    }
}

testGeocode();
