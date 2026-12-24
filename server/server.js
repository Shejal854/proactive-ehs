import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';
import connectDatabase from './config/database.js';

const port = Number(process.env.PORT || 5000);

try {
  await connectDatabase();
  app.listen(port, () => console.log(`Server listening on port ${port}`));
} catch (error) {
  console.error('Server startup failed:', error.message);
  process.exitCode = 1;
  await mongoose.disconnect();
}
