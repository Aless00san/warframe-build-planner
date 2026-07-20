import express, { type Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { config } from './config';
import { globalRateLimiter } from './middleware/rateLimiter';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import './types/express';
import healthRoutes from './routes/health.routes';
import buildRoutes from './routes/build.routes';
import itemRoutes from './routes/item.routes';
import authRoutes from './routes/auth.routes';

const app: Application = express();

app.use(
  cors({
    origin: config.FRONTEND_URL,
    credentials: true,
  })
);
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(globalRateLimiter);

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/builds', buildRoutes);
app.use('/api/items', itemRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
