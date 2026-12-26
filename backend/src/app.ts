import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { config } from './config';
import notesRouter from './routes/notes.routes';
import authRoutes from './routes/auth.routes';
import { authGuard } from './middleware/auth.middleware';
import { requestLogger, notFoundHandler, errorHandler } from './middleware';

const app = express();

app.use(
  cors({
    origin: config.corsOrigin,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(requestLogger);

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    data: { status: 'ok', timestamp: new Date().toISOString() },
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/notes', authGuard, notesRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
