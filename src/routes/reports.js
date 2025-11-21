import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { dashboardMetrics, salesReport, graphStats } from '../controllers/reportsController.js';

const router = Router();
router.use(requireAuth);

router.get('/dashboard', dashboardMetrics);
router.get('/sales', salesReport);
router.get('/graph-stats', graphStats);

export default router;


