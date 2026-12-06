import type { Request, Response } from "express";
import type { SessionLocals } from "../middleware/requireAuth.ts";
import { createCard, deleteCard, getCards, setCardCompletion } from "../services/cards.service.ts";

function parseCardId(value: string): number | undefined {
  if (!/^\d+$/.test(value)) return undefined;

  const id = Number(value);
  return id >= 1 && id <= 2_147_483_647 && Number.isInteger(id) ? id : undefined;
}

export async function listCards(req: Request, res: Response) {
  const { hideDone } = req.query;

  if (hideDone !== undefined && hideDone !== "true" && hideDone !== "false") {
    return res.status(400).json({ error: "Параметр hideDone должен иметь значение true или false" });
  }

  res.json(await getCards(hideDone === "true"));
}

export async function addCard(req: Request, res: Response<unknown, SessionLocals>) {
  const newCard = await createCard(req.body.title, res.locals.session.id);

  res.status(201).json(newCard);
}

export async function removeCard(req: Request<{ id: string }>, res: Response<unknown, SessionLocals>) {
  const id = parseCardId(req.params.id);
  if (id === undefined) {
    return res.status(400).json({ error: "Некорректный идентификатор карточки" });
  }

  const result = await deleteCard(id, res.locals.session);
  if (result === "missing") {
    return res.status(404).json({ error: "Карточка не найдена" });
  }
  if (result === "forbidden") {
    return res.status(403).json({ error: "Нет права удалить эту карточку" });
  }

  res.sendStatus(204);
}

export async function updateCardCompletion(
  req: Request<{ id: string }, unknown, { isDone: boolean }>,
  res: Response
) {
  const id = parseCardId(req.params.id);
  if (id === undefined) {
    return res.status(400).json({ error: "Некорректный идентификатор карточки" });
  }

  const card = await setCardCompletion(id, req.body.isDone);

  if (!card) {
    return res.status(404).json({ error: "Карточка не найдена" });
  }

  res.status(200).json(card);
}
