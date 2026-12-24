import mongoose from 'mongoose';

export default async function connectDatabase() {
  const { MONGO_URI } = process.env;
  if (!MONGO_URI) {
    throw new Error('MONGO_URI is required to start the server.');
  }

  await mongoose.connect(MONGO_URI);
}
