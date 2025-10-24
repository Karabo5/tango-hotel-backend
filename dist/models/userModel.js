"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.getUserById = exports.createUser = exports.findUserByEmail = void 0;
const db_1 = __importDefault(require("../config/db"));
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
