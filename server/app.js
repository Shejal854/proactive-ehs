import express from 'express';
import { fileURLToPath } from 'url';
import enquiryRoutes from './routes/enquiryRoutes.js';
import errorHandler from './middleware/errorHandler.js';
import notFound from './middleware/notFound.js';

const app = express();
const clientBuildPath = fileURLToPath(new URL('../client/dist', import.meta.url));

app.set('trust proxy', 1);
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
