import { Router } from 'express';
import { getBuilds, getMyBuilds, getBuild, create, update, remove } from '../controllers/build.controller';
import { authenticate, validateRequest } from '../middleware/auth';
import { createBuildSchema, updateBuildSchema } from '../validations/build.schema';

const router: Router = Router();

router.get('/', getBuilds);
router.get('/me', authenticate, getMyBuilds);
router.post('/', authenticate, validateRequest(createBuildSchema), create);
router.get('/:id', getBuild);
router.put('/:id', authenticate, validateRequest(updateBuildSchema), update);
router.delete('/:id', authenticate, remove);

export default router;
