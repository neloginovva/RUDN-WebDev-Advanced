import type { Request, Response } from "express";
import { createCard, deleteCard, getCards } from "../services/cards.service.ts";

export async function listCards(_req: Request, res: Response) {
  res.json(await getCards());
}

export async function addCard(req: Request, res: Response) {
  const title = req.body?.title;

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      error: "Название карточки не может быть пустым"
    });
  }

  const newCard = await createCard(title);

  res.status(201).json(newCard);
}

export async function removeCard(req: Request<{ id: string }>, res: Response) {
  const removed = await deleteCard(req.params.id);

  if (!removed) {
    return res.status(404).json({ error: "Карточка не найдена" });
  }

  res.status(200).json(removed);
}
