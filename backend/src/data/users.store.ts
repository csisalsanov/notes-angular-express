import crypto from 'crypto';
import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { pool } from './db';

export interface User {
  id: string;
  username: string;
  passwordHash: string;
  refreshToken: string | null;
}

interface UserDbRow extends RowDataPacket {
  id: string;
  username: string;
  password_hash: string;
  refresh_token: string | null;
}

function mapUser(row: UserDbRow): User {
  return {
    id: row.id,
    username: row.username,
    passwordHash: row.password_hash,
    refreshToken: row.refresh_token,
  };
}

export async function findUserByUsername(username: string): Promise<User | null> {
  const [rows] = await pool.execute<UserDbRow[]>(
    'SELECT * FROM users WHERE username = ?',
    [username]
  );
  return rows[0] ? mapUser(rows[0]) : null;
}

export async function findUserById(id: string): Promise<User | null> {
  const [rows] = await pool.execute<UserDbRow[]>(
    'SELECT * FROM users WHERE id = ?',
    [id]
  );
  return rows[0] ? mapUser(rows[0]) : null;
}

export async function createUser(username: string, passwordHash: string): Promise<User> {
  const id = crypto.randomUUID();
  await pool.execute<ResultSetHeader>(
    'INSERT INTO users (id, username, password_hash) VALUES (?, ?, ?)',
    [id, username, passwordHash]
  );
  return { id, username, passwordHash, refreshToken: null };
}

export async function updateUserRefreshToken(
  userId: string,
  refreshToken: string | null
): Promise<void> {
  await pool.execute<ResultSetHeader>(
    'UPDATE users SET refresh_token = ? WHERE id = ?',
    [refreshToken, userId]
  );
}
