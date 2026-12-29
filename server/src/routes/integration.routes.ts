import { Router } from 'express';
import { requireAuth } from '../middleware/auth.middleware';
import {
  listWebhooks,
  createWebhook,
  toggleWebhook,
  testWebhook,
  deleteWebhook,
} from '../controllers/integration.controller';

const router = Router();

router.use(requireAuth);
router.get('/webhooks', listWebhooks);
router.post('/webhooks', createWebhook);
router.patch('/webhooks/:id', toggleWebhook);
router.post('/webhooks/:id/test', testWebhook);
router.delete('/webhooks/:id', deleteWebhook);

export default router;