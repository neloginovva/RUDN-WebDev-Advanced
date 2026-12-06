import bcrypt from "bcryptjs";
import { findByEmailWithHash, insertUser } from "../repositories/users.repository.ts";
import { createToken } from "../token.ts";

export async function register(email: string, displayName: string, password: string) {
  const passwordHash = await bcrypt.hash(password, 10);
  return insertUser(email, displayName, passwordHash);
}

export async function login(email: string, password: string) {
  const account = await findByEmailWithHash(email);
  if (!account || !await bcrypt.compare(password, account.passwordHash)) return null;

  return { user: account.user, token: createToken(account.user) };
}
