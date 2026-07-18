import { Router } from 'express';
import { getBuilds, getBuildById, createBuild } from '../controllers/build.controller';

const router: Router = Router();

router.get('/', getBuilds);
router.post('/', createBuild);
router.get('/:id', getBuildById);

export default router;
