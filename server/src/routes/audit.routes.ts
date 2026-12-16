import { Router } from 'express';
import { requireAuth } from '../middleware/auth.middleware';
import { auditRateLimiter } from '../middleware/rateLimit.middleware';
import {
  handleCompareAudits,
  handleCreateAudit,
  handleDeleteAudit,
  handleExportBrokenLinksCsv,
  handleGetAudit,
  handleGetAuditProgress,
  handleGetDashboardOverview,
  handleInspectAuditImages,
  handleListAudits,
} from '../controllers/audit.controller';

const router = Router();

router.use(requireAuth);

router.get('/analytics/overview', handleGetDashboardOverview);
router.get('/compare', handleCompareAudits);
router.post('/', auditRateLimiter, handleCreateAudit);
router.get('/', handleListAudits);
router.get('/:id', handleGetAudit);
router.get('/:id/progress', handleGetAuditProgress);
router.get('/:id/images', handleInspectAuditImages);
router.get('/:id/broken-links/csv', handleExportBrokenLinksCsv);
router.delete('/:id', handleDeleteAudit);

export default router;