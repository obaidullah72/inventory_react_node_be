import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listVendors, createVendor, getVendor, updateVendor, deleteVendor } from '../controllers/vendorsController.js';

const router = Router();
router.use(requireAuth);

router.get('/', listVendors);
router.post('/', createVendor);
router.get('/:id', getVendor);
router.put('/:id', updateVendor);
router.delete('/:id', deleteVendor);

export default router;


