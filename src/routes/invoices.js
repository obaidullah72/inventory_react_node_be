import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listInvoices, createInvoice, getInvoice, updateInvoice, deleteInvoice } from '../controllers/invoicesController.js';

const router = Router();
router.use(requireAuth);

router.get('/', listInvoices);
router.post('/', createInvoice);
router.get('/:id', getInvoice);
router.put('/:id', updateInvoice);
router.delete('/:id', deleteInvoice);

export default router;


