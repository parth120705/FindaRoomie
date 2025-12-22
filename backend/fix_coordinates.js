const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const Room = require('./models/Room');
const geocoder = require('./utils/geocoder');

const updateCoordinates = async () => {
    console.log('Connecting to DB...');
    await mongoose.connect(process.env.MONGODB_URI);

    const rooms = await Room.find({});
    console.log(`Found ${rooms.length} rooms to check.`);

    for (const room of rooms) {
        if (!room.location.coordinates || !room.location.coordinates.latitude) {
            console.log(`\nFixing room: ${room.title}`);
            const locData = room.location;
            const addressStr = `${locData.address}, ${locData.city}, ${locData.state} ${locData.zipCode}`;

            try {
                console.log(`Geocoding: ${addressStr}`);
                let loc = await geocoder.geocode(addressStr);

                // Fallback: City + State + India
                if (!loc || loc.length === 0) {
                    console.log('Fallback: Trying City + State + India');
                    loc = await geocoder.geocode(`${locData.city}, ${locData.state}, India`);
                }

                if (loc && loc.length > 0) {
                    room.location.coordinates = {
                        latitude: loc[0].latitude,
                        longitude: loc[0].longitude
                    };
                    await room.save({ validateBeforeSave: false }); // Skip validation to just save coords
                    console.log(`✅ Fixed! Lat: ${loc[0].latitude}, Lng: ${loc[0].longitude}`);
                } else {
                    console.log('❌ Could not find location.');
                }
            } catch (err) {
                console.error('Error:', err.message);
            }
            // Add a small delay to avoid rate limiting
            await new Promise(r => setTimeout(r, 1000));
        } else {
            console.log(`Skipping ${room.title} (Already has coords)`);
        }
    }

    console.log('\nDone!');
    mongoose.disconnect();
};

updateCoordinates();
