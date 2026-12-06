import type { NextFunction, Request, Response } from "express";
import { readToken, type Session } from "../token.ts";

export type SessionLocals = { session: Session };

export function requireAuth(req: Request, res: Response<unknown, SessionLocals>, next: NextFunction) {
  const token: unknown = req.cookies?.token;
  const session = typeof token === "string" ? readToken(token) : null;

  if (!session) {
    res.status(401).json({ error: "Требуется вход" });
    return;
  }

  res.locals.session = session;
  next();
}
