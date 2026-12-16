import { Router } from 'express';
import {
  handleGetMe,
  handleLogin,
  handleLogout,
  handleRegister,
  handleUpdateProfile,
} from '../controllers/auth.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { authRateLimiter } from '../middleware/rateLimit.middleware';

const router = Router();

router.post('/register', authRateLimiter, handleRegister);
router.post('/login', authRateLimiter, handleLogin);
router.post('/logout', handleLogout);
router.get('/me', requireAuth, handleGetMe);
router.patch('/profile', requireAuth, handleUpdateProfile);

export default router;
