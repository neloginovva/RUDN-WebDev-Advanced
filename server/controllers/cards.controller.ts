import type { Request, Response } from "express";
import { createCard, deleteCard, getCards, setCardCompletion } from "../services/cards.service.ts";

export async function listCards(_req: Request, res: Response) {
  res.json(await getCards());
}

export async function addCard(req: Request, res: Response) {
  const newCard = await createCard(req.body.title);

  res.status(201).json(newCard);
}

export async function removeCard(req: Request<{ id: string }>, res: Response) {
  const removed = await deleteCard(req.params.id);

  if (!removed) {
    return res.status(404).json({ error: "Карточка не найдена" });
  }

  res.status(200).json(removed);
}

export async function updateCardCompletion(
  req: Request<{ id: string }, unknown, { isDone: boolean }>,
  res: Response
) {
  const card = await setCardCompletion(req.params.id, req.body.isDone);

  if (!card) {
    return res.status(404).json({ error: "Карточка не найдена" });
  }

  res.status(200).json(card);
}
