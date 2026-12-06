import { findCardOwner, insertCard, listCards, removeCard, updateCompletion } from "../repositories/cards.repository.ts";
import type { Session } from "../token.ts";

export async function getCards(hideDone: boolean) {
  return listCards(hideDone);
}

export async function createCard(title: string, ownerId: number) {
  return insertCard(title.trim(), ownerId);
}

export async function deleteCard(id: number, session: Session): Promise<"deleted" | "missing" | "forbidden"> {
  const ownerId = await findCardOwner(id);
  if (ownerId === undefined) return "missing";
  if (ownerId !== session.id && session.role !== "moderator") return "forbidden";

  return await removeCard(id, ownerId) ? "deleted" : "missing";
}

export async function setCardCompletion(id: number, isDone: boolean) {
  return updateCompletion(id, isDone);
}
