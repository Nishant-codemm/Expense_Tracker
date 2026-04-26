const mongoose = require('mongoose');
const dns = require('dns');

async function connectDB() {
  try {
    const uri = process.env.MONGO_URI;

    if (uri && uri.startsWith('mongodb+srv://')) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      console.log('ℹ️ Using public DNS servers for MongoDB SRV resolution');
    }

    await mongoose.connect(uri);
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    // process.exit(1); // Commented out to allow server to run without DB
  }
}

module.exports = connectDB;
