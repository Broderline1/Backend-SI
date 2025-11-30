import { Router } from 'express';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/profile', verifyToken, (req, res) => {
  return res.json({ msg: 'Ruta protegida', user: req.user });
});

export default router;
