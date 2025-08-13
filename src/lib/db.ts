import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env');
}

// At this point, MONGODB_URI is guaranteed to be a string
const uri = MONGODB_URI;

let cached: typeof mongoose | null = null;

async function connectDB() {
  if (cached) {
    return cached;
  }

  try {
    cached = await mongoose.connect(uri, {
      bufferCommands: false,
    });
    return cached;
  } catch (e) {
    cached = null;
    throw e;
  }
}

export default connectDB;


