import pool from '../config/db';
import { User } from '../types/userTypes';
import bcrypt from "bcryptjs";

export const findUserByEmail = async (email: string): Promise<User | null> => {
  const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  return rows[0] || null;
};

export const createUser = async (
  firstname: string,
  lastname: string,
  email: string,
  hashedPassword: string,
  contact: string
): Promise<User> => {
  const { rows } = await pool.query(
    `INSERT INTO users (firstname, lastname, email, password, contact)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, firstname, lastname, email, contact, created_at`,
    [firstname, lastname, email, hashedPassword, contact]
  );
  return rows[0];
};

export const getUserById = async (id: number): Promise<User | null> => {
  const { rows } = await pool.query(`SELECT * FROM users WHERE id=$1`, [id]);
  return rows[0] || null;
};

export const deleteUser = async (id: number): Promise<User | null> => {
  const { rows } = await pool.query("DELETE FROM users WHERE id = $1 RETURNING *", [id]);
  return rows[0] || null;
};

export const updateUserProfile = async (
  id: number,
  updates: Partial<Pick<User, 'firstname' | 'lastname' | 'email' | 'password' | 'contact'>>
): Promise<User | null> => {
  const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
  const existing = rows[0];

  if (!existing) return null;

  const firstname = updates.firstname ?? existing.firstname;
  const lastname = updates.lastname ?? existing.lastname;
  const email = updates.email ?? existing.email;

  let password_hash = existing.password;

  if (updates.password) {
    const salt = await bcrypt.genSalt(10);
    password_hash = await bcrypt.hash(updates.password, salt);
  }

   const contact = updates.contact ?? existing.contact;

  const result = await pool.query(
    `UPDATE users 
     SET firstname = $1, lastname = $2, email = $3, password = $4, contact = $5
     WHERE id = $6
     RETURNING id, firstname, lastname, email, password, contact`,
    [firstname, lastname, email, password_hash, contact, id]
  );

  return result.rows[0] || null;
};