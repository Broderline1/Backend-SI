import { Router } from 'express';
import { register, login } from '../controllers/auth.controller.js';
import { body, validationResult } from 'express-validator';

/**
 * @openapi
 * tags:
 *   name: Auth
 *   description: Endpoints para autenticación y manejo de tokens
 */
const router = Router();

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Omar Campos
 *               email:
 *                 type: string
 *                 example: omar@example.com
 *               password:
 *                 type: string
 *                 example: 12345678
 *             required:
 *               - name
 *               - email
 *               - password
 *     responses:
 *       201:
 *         description: Usuario creado correctamente
 *       400:
 *         description: Datos faltantes o email duplicado
 *       500:
 *         description: Error interno del servidor
 */
router.post('/register', [
  body('name')
    .trim()
    .isLength({ min: 3, max: 30 })
    .matches(/^[\p{L} ]+$/u)
    .withMessage("El nombre solo puede contener letras y espacios"),

  body('email').isEmail().withMessage("Email inválido"),

  body('password')
    .isLength({ min: 8, max: 50 })
    .withMessage("La contraseña debe tener entre 8 y 50 caracteres"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
], register);
/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     summary: Iniciar sesión con email y contraseña
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: omar@example.com
 *               password:
 *                 type: string
 *                 example: 12345678
 *             required:
 *               - email
 *               - password
 *     responses:
 *       200:
 *         description: Inicio de sesión exitoso. Devuelve token JWT.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: number
 *                       example: 1
 *                     name:
 *                       type: string
 *                       example: Omar
 *                     email:
 *                       type: string
 *                       example: omar@example.com
 *       400:
 *         description: Credenciales inválidas
 *       500:
 *         description: Error interno del servidor
 */
router.post('/login', login);

export default router;
