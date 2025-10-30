import express from 'express';
import passport from 'passport';
import { register, login, getMe, googleCallback } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Manual auth routes
router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticate, getMe);

// Google OAuth routes
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get(
    '/google/callback',
    passport.authenticate('google', { session: false, failureRedirect: '/login' }),
    googleCallback
);

export default router;
