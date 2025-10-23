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
exports.deleteUser = exports.getUserById = exports.createUser = exports.findUserByEmail = void 0;
const db_1 = __importDefault(require("../config/db"));
const findUserByEmail = (email) => __awaiter(void 0, void 0, void 0, function* () {
    const { rows } = yield db_1.default.query('SELECT * FROM users WHERE email = $1', [email]);
    return rows[0] || null;
});
exports.findUserByEmail = findUserByEmail;
const createUser = (firstname, lastname, email, hashedPassword, contact) => __awaiter(void 0, void 0, void 0, function* () {
    const { rows } = yield db_1.default.query(`INSERT INTO users (firstname, lastname, email, password, contact)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, firstname, lastname, email, contact, created_at`, [firstname, lastname, email, hashedPassword, contact]);
    return rows[0];
});
exports.createUser = createUser;
const getUserById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const { rows } = yield db_1.default.query(`SELECT * FROM users WHERE id=$1`, [id]);
    return rows[0] || null;
});
exports.getUserById = getUserById;
const deleteUser = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const { rows } = yield db_1.default.query("DELETE FROM users WHERE id = $1 RETURNING *", [id]);
    return rows[0] || null;
});
exports.deleteUser = deleteUser;
