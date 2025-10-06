import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listTransactions, createPurchase, createSale, createAdjustment, updateTransaction, deleteTransaction } from '../controllers/transactionsController.js';

const router = Router();
router.use(requireAuth);

router.get('/', listTransactions);
router.post('/purchase', createPurchase);
router.post('/sale', createSale);
router.post('/adjustment', createAdjustment);
router.put('/:id', updateTransaction);
router.delete('/:id', deleteTransaction);

export default router;


