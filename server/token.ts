import jwt from "jsonwebtoken";
import type { Role } from "./types/user.ts";

export const SESSION_SECONDS = 2 * 60 * 60;

export type Session = { id: number; role: Role };

const secret = process.env.JWT_SECRET;
if (!secret) throw new Error("Укажи JWT_SECRET в server/.env");
const signingKey = secret;

export function createToken({ id, role }: Session): string {
  return jwt.sign({ role }, signingKey, {
    algorithm: "HS256",
    subject: String(id),
    expiresIn: SESSION_SECONDS
  });
}

export function readToken(token: string): Session | null {
  try {
    const payload = jwt.verify(token, signingKey, { algorithms: ["HS256"] });
    if (
      typeof payload === "string" ||
      typeof payload.sub !== "string" ||
      !/^[1-9]\d*$/.test(payload.sub) ||
      !Number.isInteger(payload.exp) ||
      !Number.isInteger(payload.iat) ||
      (payload.role !== "user" && payload.role !== "moderator")
    ) return null;

    const id = Number(payload.sub);
    if (!Number.isSafeInteger(id) || id > 2_147_483_647) return null;

    return { id, role: payload.role };
  } catch {
    return null;
  }
}
