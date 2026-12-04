
import { Router } from "express";
import { register, login } from "../controllers/auth.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Auth
 *     description: Authentication endpoints
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Register a new user
 *     requestBody:
 *       description: User object that contains required attributes
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: Youssef
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user123@gmail.com
 *               password:
 *                 type: string
 *                 example: 12345678
 *     responses:
 *       '400':
 *         description: Missing required fields
 *       '201':
 *         description: User created successfully
 */
router.post("/register", register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Login and receive a JWT
 *     requestBody:
 *       description: User credentials
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user123@gmail.com
 *               password:
 *                 type: string
 *                 example: 12345678
 *     responses:
 *       '400':
 *         description: Invalid credentials
 *       '200':
 *         description: Login successful, JWT returned
 */
router.post("/login", login);

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *       properties:
 *         name:
 *           type: string
 *           example: Youssef
 *         email:
 *           type: string
 *           format: email
 *           example: admin123@gmail.com
 *         password:
 *           type: string
 *           example: 123456789
 *         role:
 *           type: string
 *           example: user
 *
 *   securitySchemes:
 *     BearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */

export default router;
