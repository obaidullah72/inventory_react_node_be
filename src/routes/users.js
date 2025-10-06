import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { listUsers, createUser, getUser, updateUser, deleteUser } from '../controllers/usersController.js';

const router = Router();

router.use(requireAuth, requireRole(['admin']));

router.get('/', listUsers);
router.post('/', createUser);
router.get('/:id', getUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;


