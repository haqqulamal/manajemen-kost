import { Router } from 'express';
import {
  loginUser,
  registerUser,
  getCurrentUser,
} from '../controllers/authController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.post('/login', loginUser);
router.post('/register', registerUser);
router.get('/me', authMiddleware, getCurrentUser);

export default router;
