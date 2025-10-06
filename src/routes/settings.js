import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { listSettings, upsertSetting, deleteSetting } from '../controllers/settingsController.js';

const router = Router();
router.use(requireAuth, requireRole(['admin']));

router.get('/', listSettings);
router.post('/', upsertSetting);
router.delete('/:key', deleteSetting);

export default router;


