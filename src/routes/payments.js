import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listPayments, createPayment, deletePayment } from '../controllers/paymentsController.js';

const router = Router();
router.use(requireAuth);

router.get('/', listPayments);
router.post('/', createPayment);
router.delete('/:id', deletePayment);

export default router;


