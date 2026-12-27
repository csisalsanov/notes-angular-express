import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import {
  findUserByUsername,
  findUserById,
  createUser,
  updateUserRefreshToken,
} from '../data/users.store';
import { asyncHandler } from '../middleware';

const router = Router();

interface CredentialsDto {
  username?: string;
  password?: string;
}

const refreshTokenCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  path: '/',
};

const sendRefreshTokenCookie = (res: Response, token: string): void => {
  res.cookie('refreshToken', token, {
    ...refreshTokenCookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

const signAccessToken = (user: { id: string; username: string }): string =>
  jwt.sign({ userId: user.id, username: user.username }, config.jwtSecret, {
    expiresIn: '15m',
  });

const signRefreshToken = (userId: string): string =>
  jwt.sign({ userId }, config.jwtRefreshSecret, { expiresIn: '7d' });

router.post(
  '/register',
  asyncHandler(async (req, res) => {
    const { username, password } = req.body as CredentialsDto;
    const cleanUsername = username?.trim();

    if (!cleanUsername || !password?.trim()) {
      res.status(400).json({ success: false, message: 'Username and password are required' });
      return;
    }

    if (await findUserByUsername(cleanUsername)) {
      res.status(400).json({ success: false, message: 'Username is already taken' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    await createUser(cleanUsername, passwordHash);

    res.status(201).json({ success: true, message: 'User registered' });
  })
);

router.post(
  '/login',
  asyncHandler(async (req, res) => {
    const { username, password } = req.body as CredentialsDto;
    const cleanUsername = username?.trim();

    if (!cleanUsername || !password?.trim()) {
      res.status(400).json({ success: false, message: 'Username and password are required' });
      return;
    }

    const user = await findUserByUsername(cleanUsername);
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      res.status(401).json({ success: false, message: 'Invalid username or password' });
      return;
    }

    const token = signAccessToken(user);
    const refreshToken = signRefreshToken(user.id);
    await updateUserRefreshToken(user.id, refreshToken);
    sendRefreshTokenCookie(res, refreshToken);

    res.json({ success: true, data: { username: user.username, token } });
  })
);

router.post(
  '/refresh',
  asyncHandler(async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      res.status(401).json({ success: false, message: 'Refresh token is missing' });
      return;
    }

    let userId: string;
    try {
      ({ userId } = jwt.verify(refreshToken, config.jwtRefreshSecret) as { userId: string });
    } catch {
      res.status(403).json({ success: false, message: 'Invalid refresh token' });
      return;
    }

    const user = await findUserById(userId);
    if (!user || user.refreshToken !== refreshToken) {
      res.status(403).json({ success: false, message: 'Invalid session' });
      return;
    }

    const newToken = signAccessToken(user);
    const newRefreshToken = signRefreshToken(user.id);
    await updateUserRefreshToken(user.id, newRefreshToken);
    sendRefreshTokenCookie(res, newRefreshToken);

    res.json({ success: true, data: { token: newToken } });
  })
);

router.post(
  '/logout',
  asyncHandler(async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;

    if (refreshToken) {
      try {
        const { userId } = jwt.verify(refreshToken, config.jwtRefreshSecret) as {
          userId: string;
        };
        await updateUserRefreshToken(userId, null);
      } catch {
        // An expired or invalid cookie needs no server-side cleanup.
      }
    }

    res.clearCookie('refreshToken', refreshTokenCookieOptions);
    res.json({ success: true, message: 'Logged out' });
  })
);

export default router;
