import { Router } from 'express';
import { register, login, refresh, logout, me } from '../controllers/auth.controller';
import { registerSchema, loginSchema } from '../schemas/auth.schema';
import { validateRequest, authenticate } from '../middleware/auth';
import { authRateLimiter } from '../middleware/rateLimiter';

const router: Router = Router();

router.post('/register', authRateLimiter, validateRequest(registerSchema), register);
router.post('/login', authRateLimiter, validateRequest(loginSchema), login);
router.post('/refresh', refresh);
router.post('/logout', logout);
router.get('/me', authenticate, me);

export default router;
