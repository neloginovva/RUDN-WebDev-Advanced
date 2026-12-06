import { pool } from "../db/pool.ts";
import type { Role, User } from "../types/user.ts";

type UserRow = {
  id: number;
  email: string;
  display_name: string;
  role: Role;
};

function toUser(row: UserRow): User {
  return { id: row.id, email: row.email, displayName: row.display_name, role: row.role };
}

export async function insertUser(email: string, displayName: string, passwordHash: string): Promise<User | null> {
  try {
    const { rows: [row] } = await pool.query<UserRow>(
      "INSERT INTO users (email, display_name, password_hash) VALUES ($1, $2, $3) RETURNING id, email, display_name, role",
      [email, displayName, passwordHash]
    );
    return toUser(row);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "23505") return null;
    throw error;
  }
}

type UserWithHashRow = UserRow & { password_hash: string };

export async function findByEmailWithHash(email: string): Promise<{ user: User; passwordHash: string } | null> {
  const { rows: [row] } = await pool.query<UserWithHashRow>(
    "SELECT id, email, display_name, role, password_hash FROM users WHERE email = $1",
    [email]
  );
  return row ? { user: toUser(row), passwordHash: row.password_hash } : null;
}
