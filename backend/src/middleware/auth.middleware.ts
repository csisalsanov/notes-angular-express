import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import { Note } from '../types/note.types';

export interface AuthenticatedRequest extends Request {
  user?: { userId: string; username: string };
  note?: Note;
}

export const authGuard = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      message: 'Authorization token is required',
    });
    return;
  }

  const token = authHeader.split(' ')[1];

  try {
    req.user = jwt.verify(token, config.jwtSecret) as { userId: string; username: string };
    next();
  } catch {
    // 401 signals the frontend interceptor to attempt a refresh-token flow.
    res.status(401).json({
      success: false,
      message: 'Invalid or expired access token',
    });
  }
};
