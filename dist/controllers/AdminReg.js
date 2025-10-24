"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerAdmin = void 0;
const db_1 = __importDefault(require("../config/db"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_SECRET = process.env.JWT_SECRET || 'tango_jwt_secret_key';
const SALT_ROUNDS = 10;
const registerAdmin = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { full_name, email, password } = req.body;
        if (!full_name || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: 'Invalid email format' });
        }
        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                message: 'Password must be at least 6 characters and contain letters and numbers',
            });
        }
        const existing = yield db_1.default.query('SELECT * FROM admins WHERE email=$1', [email]);
        if (existing.rows.length > 0) {
            return res.status(400).json({ message: 'Admin already exists' });
        }
        const hashedPassword = yield bcrypt_1.default.hash(password, SALT_ROUNDS);
        const result = yield db_1.default.query(`INSERT INTO admins (full_name, email, password_hash)
       VALUES ($1, $2, $3) RETURNING admin_id, full_name, email, created_at`, [full_name, email, hashedPassword]);
        const admin = result.rows[0];
        const token = jsonwebtoken_1.default.sign({ admin_id: admin.admin_id, email: admin.email }, JWT_SECRET, {
            expiresIn: '1h',
        });
        res.status(201).json({ admin, token });
    }
    catch (err) {
        console.error('Error registering admin:', err);
        res.status(500).json({ message: 'Error registering admin' });
    }
});
exports.registerAdmin = registerAdmin;
