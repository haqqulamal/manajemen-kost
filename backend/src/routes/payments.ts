import { Router } from 'express';
import {
  getPayments,
  getPayment,
  createPayment,
  updatePayment,
  deletePayment,
  getDashboardStats,
} from '../controllers/paymentController.js';
import { authMiddleware, adminOnly } from '../middleware/auth.js';

const router = Router();

router.use(authMiddleware);

router.get('/', getPayments);
router.get('/dashboard/stats', adminOnly, getDashboardStats);
router.get('/:id', getPayment);
router.post('/', adminOnly, createPayment);
router.put('/:id', updatePayment);
router.delete('/:id', adminOnly, deletePayment);

export default router;
