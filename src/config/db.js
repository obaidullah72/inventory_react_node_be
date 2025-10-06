import mongoose from 'mongoose';

let isConnected = false;

export async function connectToDatabase() {
  if (isConnected) return;
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/inventory';
  const dbName = process.env.MONGODB_DB || undefined;

  try {
    await mongoose.connect(mongoUri, {
      dbName,
    });
    isConnected = true;
    // eslint-disable-next-line no-console
    console.log('Connected to MongoDB');
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
}


