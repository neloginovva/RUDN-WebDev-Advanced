import { insertCard, listCards, removeCard, updateCompletion } from "../repositories/cards.repository.ts";

// Пользователь из seed.sql до появления входа в теме 6.
const CURRENT_USER_ID = 1;

export async function getCards(hideDone: boolean) {
  return listCards(hideDone);
}

export async function createCard(title: string) {
  return insertCard(title.trim(), CURRENT_USER_ID);
}

export async function deleteCard(id: number) {
  return removeCard(id);
}

export async function setCardCompletion(id: number, isDone: boolean) {
  return updateCompletion(id, isDone);
}
