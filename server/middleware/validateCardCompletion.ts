import { json, type NextFunction, type Request, type Response } from "express";

const parseJson = json();

export function validateCardCompletion(req: Request, res: Response, next: NextFunction) {
  parseJson(req, res, (error?: unknown) => {
    const body: unknown = req.body;

    if (
      error ||
      typeof body !== "object" ||
      body === null ||
      !Object.hasOwn(body, "isDone") ||
      typeof (body as { isDone: unknown }).isDone !== "boolean"
    ) {
      res.status(400).json({ error: "Поле isDone должно быть логическим значением" });
      return;
    }

    next();
  });
}
