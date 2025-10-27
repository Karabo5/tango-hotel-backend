"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUserProfile = exports.deleteUser = exports.getUserById = exports.createUser = exports.findUserByEmail = void 0;
const db_1 = __importDefault(require("../config/db"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const findUserByEmail = async (email) => {
    const { rows } = await db_1.default.query('SELECT * FROM users WHERE email = $1', [email]);
    return rows[0] || null;
};
exports.findUserByEmail = findUserByEmail;
const createUser = async (firstname, lastname, email, hashedPassword, contact) => {
    const { rows } = await db_1.default.query(`INSERT INTO users (firstname, lastname, email, password, contact)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, firstname, lastname, email, contact, created_at`, [firstname, lastname, email, hashedPassword, contact]);
    return rows[0];
};
exports.createUser = createUser;
const getUserById = async (id) => {
    const { rows } = await db_1.default.query(`SELECT * FROM users WHERE id=$1`, [id]);
    return rows[0] || null;
};
exports.getUserById = getUserById;
const deleteUser = async (id) => {
    const { rows } = await db_1.default.query("DELETE FROM users WHERE id = $1 RETURNING *", [id]);
    return rows[0] || null;
};
exports.deleteUser = deleteUser;
const updateUserProfile = async (id, updates) => {
    const { rows } = await db_1.default.query("SELECT * FROM users WHERE id = $1", [id]);
    const existing = rows[0];
    if (!existing)
        return null;
    const firstname = updates.firstname ?? existing.firstname;
    const lastname = updates.lastname ?? existing.lastname;
    const email = updates.email ?? existing.email;
    let password_hash = existing.password;
    if (updates.password) {
        const salt = await bcryptjs_1.default.genSalt(10);
        password_hash = await bcryptjs_1.default.hash(updates.password, salt);
    }
    const contact = updates.contact ?? existing.contact;
    const result = await db_1.default.query(`UPDATE users 
     SET firstname = $1, lastname = $2, email = $3, password = $4, contact = $5
     WHERE id = $6
     RETURNING id, firstname, lastname, email, password, contact`, [firstname, lastname, email, password_hash, contact, id]);
    return result.rows[0] || null;
};
exports.updateUserProfile = updateUserProfile;
