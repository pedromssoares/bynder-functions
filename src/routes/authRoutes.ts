import { Router } from 'express';
import { AuthController } from '../controllers/authController';

const router = Router();
const authController = new AuthController();

// Rotas de autenticação OAuth 2.0
router.get('/login', authController.login);
router.get('/callback', authController.callback);
router.get('/status', authController.getStatus);
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);

export { router as authRoutes };
