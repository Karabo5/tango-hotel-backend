import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import pool from '../config/db';

interface AuthRequest extends Request {
  admin?: { adminId: number; email: string };
  user?: { userId: number; email: string };
}

const JWT_SECRET = process.env.JWT_SECRET || 'tango_jwt_secret_key';

export const verifyAdminToken = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader?.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Token missing' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { adminId: number; email: string };
    const result = await pool.query('SELECT * FROM admins WHERE id=$1', [decoded.adminId]);

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    req.admin = { adminId: decoded.adminId, email: decoded.email };
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Invalid or expired token' });
  }
};

export const verifyUserToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader?.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Token missing' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: number; email: string };
    if (!decoded.userId || !decoded.email) {
      return res.status(401).json({ error: 'Invalid token payload' });
    }

    req.user = decoded; 
    next();
  } catch (err) {
    console.error('Invalid or expired token:', err);
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};
