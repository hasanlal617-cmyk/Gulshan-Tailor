import mongoose from 'mongoose';

let dbConnected = false;

export const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.warn('[DB] MONGO_URI is not set. Running with local JSON fallback storage.');
    dbConnected = false;
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 4000,
    });
    dbConnected = true;
    console.log(`[DB] MongoDB connected: ${mongoose.connection.host}`);
    return true;
  } catch (err) {
    dbConnected = false;
    console.warn(`[DB] MongoDB unavailable (${err.message}). Running with local JSON fallback storage.`);
    return false;
  }
};

export const isDbConnected = () => dbConnected && mongoose.connection.readyState === 1;
