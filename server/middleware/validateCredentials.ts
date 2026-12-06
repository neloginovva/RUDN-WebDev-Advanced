import { json, type NextFunction, type Request, type Response } from "express";

const parseJson = json();

export function validateCredentials(req: Request, res: Response, next: NextFunction) {
  parseJson(req, res, (error?: unknown) => {
    const { email, password } = req.body ?? {};

    if (
      error ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof password !== "string" ||
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      res.status(400).json({ error: "Укажи корректный email и пароль от 8 символов и до 72 байт" });
      return;
    }

    next();
  });
}
