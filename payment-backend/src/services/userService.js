import { pool } from '../config/db.js';
import { HttpError } from '../utils/httpError.js';
import { maskEmail } from '../utils/maskEmail.js';

export async function getUserById(userId) {
  const result = await pool.query(
    'SELECT id, username, balance, created_at FROM users WHERE id = $1',
    [userId]
  );
  if (result.rowCount === 0) {
    throw new HttpError(404, 'User account not found');
  }
  const user = result.rows[0];
  return { ...user, balance: String(user.balance) };
}

export async function listUsers(excludedUserId) {
  const result = await pool.query(
    'SELECT id, username FROM users WHERE id <> $1 ORDER BY username LIMIT 100',
    [excludedUserId]
  );
  return result.rows.map((user) => ({ ...user, username: maskEmail(user.username) }));
}
