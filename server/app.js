import express from 'express';
import { fileURLToPath } from 'url';
import enquiryRoutes from './routes/enquiryRoutes.js';
import errorHandler from './middleware/errorHandler.js';
import notFound from './middleware/notFound.js';

const app = express();
const clientBuildPath = fileURLToPath(new URL('../client/dist', import.meta.url));
const allowedOrigins = new Set(
  (process.env.CLIENT_ORIGIN || '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean)
);

app.set('trust proxy', 1);
app.use((req, res, next) => {
  const origin = req.get('Origin');
  if (origin) {
    res.vary('Origin');
    if (allowedOrigins.has(origin)) {
      res.set('Access-Control-Allow-Origin', origin);
      res.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.set('Access-Control-Allow-Headers', 'Content-Type, x-admin-key');
    }
  }

  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }

  next();
});
app.use(express.json({ limit: '20kb' }));
app.use('/api/enquiries', enquiryRoutes);
app.use('/api', notFound);
app.use(express.static(clientBuildPath));
app.get('*', (req, res, next) => {
  res.sendFile(fileURLToPath(new URL('../client/dist/index.html', import.meta.url)), error => {
    if (error) next(error);
  });
});
app.use(errorHandler);

export default app;
