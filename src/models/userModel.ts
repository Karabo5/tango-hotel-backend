import pool from '../config/db';
import { User } from '../types/userTypes';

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

