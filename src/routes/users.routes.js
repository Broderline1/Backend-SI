import { Router } from 'express';
import { getAllUsers } from '../controllers/users.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

/**
 * @openapi
 * tags:
 *   name: Users
 *   description: Endpoints para gestión de usuarios
 */
const router = Router();

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Obtiene todos los usuarios registrados
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       401:
 *         description: No autorizado, token inválido o ausente
 */

/**
 * @openapi
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         username:
 *           type: string
 *         email:
 *           type: string
 */

// Ruta protegida para obtener todos los usuarios
router.get('/', verifyToken, getAllUsers);

export default router;
