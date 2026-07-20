import { Router } from 'express';
import { getItems, getItemByUniqueName } from '../controllers/item.controller';

const router: Router = Router();

router.get('/', getItems);
router.get('/:uniqueName', getItemByUniqueName);

export default router;
