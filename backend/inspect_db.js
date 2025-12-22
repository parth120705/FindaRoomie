const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const Room = require('./models/Room');
const connectDB = require('./db/database');

const inspectRooms = async () => {
    // Override MONGODB_URI if needed, or rely on .env (locally)
    console.log('Connecting to DB...');
    await mongoose.connect(process.env.MONGODB_URI);

    const rooms = await Room.find().limit(5);
    console.log(`Found ${rooms.length} rooms.`);

    rooms.forEach(room => {
        console.log(`\nRoom: ${room.title}`);
        console.log(`Address: ${room.location.address}, ${room.location.city}`);
        console.log(`Coordinates:`, room.location.coordinates);
    });

    mongoose.disconnect();
};

inspectRooms();
