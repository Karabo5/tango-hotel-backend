// import { Request, Response, NextFunction } from 'express';
// import jwt from 'jsonwebtoken';
// import pool from '../config/db';

// interface AuthRequest extends Request {
//   admin?: { admin_id: number; email: string };
// }

// const JWT_SECRET = process.env.JWT_SECRET || 'tango_jwt_secret_key';

// export const verifyAdminToken = async (req: AuthRequest, res: Response, next: NextFunction) => {
//   const authHeader = req.headers['authorization'];
//   const token = authHeader && authHeader.split(' ')[1];

//   if (!token) return res.status(401).json({ message: 'Token missing' });

//   try {
//     const decoded = jwt.verify(token, JWT_SECRET) as { admin_id: number; email: string };

//     // Verify admin exists
//     const result = await pool.query('SELECT * FROM admins WHERE admin_id=$1', [decoded.admin_id]);
//     if (result.rows.length === 0) return res.status(401).json({ message: 'Invalid token' });

//     req.admin = { admin_id: decoded.admin_id, email: decoded.email };
//     next();
//   } catch (err) {
//     return res.status(403).json({ message: 'Invalid or expired token' });
//   }
// };

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import pool from '../config/db';

interface AuthRequest extends Request {
  admin?: { id: number; email: string };
}

const JWT_SECRET = process.env.JWT_SECRET || 'tango_jwt_secret_key';

export const verifyAdminToken = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token missing' });
  }

  try {
    
    const decoded = jwt.verify(token, JWT_SECRET) as { adminId: number; email: string };

    const result = await pool.query('SELECT * FROM admins WHERE id=$1', [decoded.adminId]);
    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    req.admin = { id: decoded.adminId, email: decoded.email };

    next();
  } catch (err) {
    console.error('JWT verification error:', err);
    return res.status(403).json({ message: 'Invalid or expired token' });
  }
};

