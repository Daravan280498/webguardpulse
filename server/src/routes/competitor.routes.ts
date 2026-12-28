import { Router } from 'express';
import { requireAuth } from '../middleware/auth.middleware';
import {
  listCompetitors,
  addCompetitor,
  deleteCompetitor,
} from '../controllers/competitor.controller';

const router = Router();

router.use(requireAuth);
router.get('/', listCompetitors);
router.post('/', addCompetitor);
router.delete('/:id', deleteCompetitor);

export default router;