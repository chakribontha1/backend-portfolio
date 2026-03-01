/**
 * MongoDB connection via Mongoose.
 * Reads MONGO_URI from environment — never hardcode credentials.
 */
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // Modern Mongoose versions don't need useNewUrlParser / useUnifiedTopology
    });
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`❌ MongoDB connection error: ${err.message}`);
    process.exit(1); // Crash fast; let systemd / PM2 restart
  }
};

module.exports = connectDB;
