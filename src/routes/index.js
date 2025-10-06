import { Router } from 'express';
import authRouter from './auth.js';
import usersRouter from './users.js';
import productsRouter from './products.js';
import categoriesRouter from './categories.js';
import customersRouter from './customers.js';
import vendorsRouter from './vendors.js';
import transactionsRouter from './transactions.js';
import invoicesRouter from './invoices.js';
import paymentsRouter from './payments.js';
import reportsRouter from './reports.js';
import settingsRouter from './settings.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({ message: 'Inventory API' });
});

// Placeholders to mount feature routers
router.use('/auth', authRouter);
router.use('/users', usersRouter);
router.use('/products', productsRouter);
router.use('/categories', categoriesRouter);
router.use('/customers', customersRouter);
router.use('/vendors', vendorsRouter);
router.use('/transactions', transactionsRouter);
router.use('/invoices', invoicesRouter);
router.use('/payments', paymentsRouter);
router.use('/reports', reportsRouter);
router.use('/settings', settingsRouter);
// router.use('/products', productsRouter);
// router.use('/categories', categoriesRouter);
// router.use('/vendors', vendorsRouter);
// router.use('/customers', customersRouter);
// router.use('/transactions', transactionsRouter);
// router.use('/invoices', invoicesRouter);
// router.use('/payments', paymentsRouter);
// router.use('/reports', reportsRouter);
// router.use('/settings', settingsRouter);

export default router;


