import type { CookieOptions, Request, Response } from "express";
import { login, register } from "../services/auth.service.ts";
import { SESSION_SECONDS } from "../token.ts";

const tokenCookie: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/"
};

export async function registerUser(req: Request, res: Response) {
  const { email, displayName, password } = req.body;
  const name = typeof displayName === "string" && displayName.trim() ? displayName.trim() : email;
  const user = await register(email, name, password);

  if (!user) {
    return res.status(409).json({ error: "Пользователь с таким email уже существует" });
  }

  res.status(201).json(user);
}

export async function loginUser(req: Request, res: Response) {
  const { email, password } = req.body;
  const session = await login(email, password);

  if (!session) {
    return res.status(401).json({ error: "Неверная почта или пароль" });
  }

  res.cookie("token", session.token, { ...tokenCookie, maxAge: SESSION_SECONDS * 1000 });
  res.status(200).json(session.user);
}

export function logoutUser(_req: Request, res: Response) {
  res.clearCookie("token", tokenCookie);
  res.sendStatus(204);
}
