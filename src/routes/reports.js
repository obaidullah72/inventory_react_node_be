import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { dashboardMetrics, salesReport } from '../controllers/reportsController.js';

const router = Router();
router.use(requireAuth);

router.get('/dashboard', dashboardMetrics);
router.get('/sales', salesReport);

export default router;


