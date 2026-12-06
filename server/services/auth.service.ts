import bcrypt from "bcryptjs";
import { insertUser } from "../repositories/users.repository.ts";

export async function register(email: string, displayName: string, password: string) {
  const passwordHash = await bcrypt.hash(password, 10);
  return insertUser(email, displayName, passwordHash);
}
