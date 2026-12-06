import type { Request, Response } from "express";
import { login, register } from "../services/auth.service.ts";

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

  res.status(200).json(session.user);
}
