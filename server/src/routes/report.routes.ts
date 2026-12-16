import { Router } from 'express';
import { requireAuth } from '../middleware/auth.middleware';
import {
  handleExportFullReportCsv,
  handleExportFullReportPdf,
  handleGetSharedReport,
  handleToggleShareReport,
} from '../controllers/report.controller';

const router = Router();

// Public read-only endpoint for shared report links
router.get('/shared/:shareToken', handleGetSharedReport);

// Authenticated export & sharing endpoints
router.get('/:id/csv', requireAuth, handleExportFullReportCsv);
router.get('/:id/pdf', requireAuth, handleExportFullReportPdf);
router.post('/:id/share', requireAuth, handleToggleShareReport);

export default router;