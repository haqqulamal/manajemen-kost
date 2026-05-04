import { Router } from 'express';
import {
  getTenants,
  getTenant,
  createTenant,
  updateTenant,
  deleteTenant,
} from '../controllers/tenantController.js';
import { authMiddleware, adminOnly } from '../middleware/auth.js';

const router = Router();

router.use(authMiddleware);

router.get('/', adminOnly, getTenants);
router.get('/:id', getTenant);
router.post('/', adminOnly, createTenant);
router.put('/:id', adminOnly, updateTenant);
router.delete('/:id', adminOnly, deleteTenant);

export default router;
