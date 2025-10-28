"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyUserToken = exports.verifyAdminToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = __importDefault(require("../config/db"));
const JWT_SECRET = process.env.JWT_SECRET || 'tango_jwt_secret_key';
const verifyAdminToken = async (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader?.split(' ')[1];
    if (!token)
        return res.status(401).json({ message: 'Token missing' });
    try {
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        const result = await db_1.default.query('SELECT * FROM admins WHERE id=$1', [decoded.adminId]);
        if (result.rows.length === 0) {
            return res.status(401).json({ message: 'Invalid token' });
        }
        req.admin = { adminId: decoded.adminId, email: decoded.email };
        next();
    }
    catch (err) {
        return res.status(403).json({ message: 'Invalid or expired token' });
    }
};
exports.verifyAdminToken = verifyAdminToken;
const verifyUserToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader?.split(' ')[1];
    if (!token)
        return res.status(401).json({ error: 'Token missing' });
    try {
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        if (!decoded.userId || !decoded.email) {
            return res.status(401).json({ error: 'Invalid token payload' });
        }
        req.user = decoded;
        next();
    }
    catch (err) {
        console.error('Invalid or expired token:', err);
        return res.status(403).json({ error: 'Invalid or expired token' });
    }
};
exports.verifyUserToken = verifyUserToken;
