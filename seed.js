// seed.js
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Trip = require('./app_server/models/travlr'); // adjust if needed

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1/travlr', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

mongoose.connection.once('open', async () => {
  console.log('✅ Connected to MongoDB. Seeding data...');

  try {
    // Read trips.json
    const dataPath = path.join(__dirname, 'data', 'trips.json');
    const tripsData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

    // Clear and seed
// Inside try block in seed.js
await Trip.deleteMany({});
const inserted = await Trip.insertMany(tripsData);
console.log(`🌱 ${inserted.length} trips inserted into MongoDB.`);
  } catch (err) {
    console.error('❌ Error during seeding:', err);
  } finally {
    mongoose.connection.close();
  }
});