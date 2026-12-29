import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import path from 'path';
import fs from 'fs';
import { env } from './config/env';
import healthRoutes from './routes/health.routes';
import authRoutes from './routes/auth.routes';
import auditRoutes from './routes/audit.routes';
import reportRoutes from './routes/report.routes';
import aiRoutes from './routes/ai.routes';
import { globalErrorHandler } from './middleware/error.middleware';
import alertRoutes from './routes/alert.routes';
import competitorRoutes from './routes/competitor.routes';
import contentRoutes from './routes/content.routes';
import integrationRoutes from './routes/integration.routes';

const app = express();

app.set('trust proxy', 1);
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);
app.use(
  cors({
    origin: env.NODE_ENV === 'production' ? true : env.CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/audits', auditRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/competitors', competitorRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/integrations', integrationRoutes);

// Serve built React frontend in production
const clientDistPath = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get(/^(?!\/api).*/, (_req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
} else {
  app.use((_req, res) => {
    res.status(404).json({ message: 'API endpoint not found' });
  });
}

app.use(globalErrorHandler);

app.listen(env.PORT, () => {
  console.log(`🚀 WebGuardPulse running on port ${env.PORT}`);
});