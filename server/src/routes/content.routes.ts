import { Router } from 'express';
import { requireAuth } from '../middleware/auth.middleware';
import { analyzeContent } from '../controllers/content.controller';

const router = Router();

router.use(requireAuth);
router.post('/analyze', analyzeContent);

export default router;