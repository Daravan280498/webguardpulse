import { Router } from 'express';
import { requireAuth } from '../middleware/auth.middleware';
import {
  listAlerts,
  markAlertRead,
  markAllAlertsRead,
  deleteAlert,
} from '../controllers/alert.controller';

const router = Router();

router.use(requireAuth);
router.get('/', listAlerts);
router.patch('/read-all', markAllAlertsRead);
router.patch('/:id/read', markAlertRead);
router.delete('/:id', deleteAlert);

export default router;