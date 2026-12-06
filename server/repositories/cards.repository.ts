import { pool } from "../db/pool.ts";
import type { Card } from "../types/card.ts";

type CardRow = {
  id: number;
  title: string;
  is_done: boolean;
  is_urgent: boolean;
};

function toCard(row: CardRow): Card {
  return { id: String(row.id), title: row.title, isDone: row.is_done, isUrgent: row.is_urgent };
}

export async function listCards(hideDone: boolean): Promise<Card[]> {
  const result = hideDone
    ? await pool.query<CardRow>(
        "SELECT id, title, is_done, is_urgent FROM cards WHERE is_done = $1 ORDER BY id",
        [false]
      )
    : await pool.query<CardRow>("SELECT id, title, is_done, is_urgent FROM cards ORDER BY id");

  return result.rows.map(toCard);
}

export async function insertCard(title: string, ownerId: number): Promise<Card> {
  const { rows: [row] } = await pool.query<CardRow>(
    "INSERT INTO cards (title, owner_id) VALUES ($1, $2) RETURNING id, title, is_done, is_urgent",
    [title, ownerId]
  );
  return toCard(row);
}

export async function findCardOwner(id: number): Promise<number | undefined> {
  const { rows: [row] } = await pool.query<{ owner_id: number }>(
    "SELECT owner_id FROM cards WHERE id = $1",
    [id]
  );
  return row?.owner_id;
}

export async function removeCard(id: number, ownerId: number): Promise<boolean> {
  const { rowCount } = await pool.query(
    "DELETE FROM cards WHERE id = $1 AND owner_id = $2",
    [id, ownerId]
  );
  return rowCount === 1;
}

export async function updateCompletion(id: number, isDone: boolean): Promise<Card | undefined> {
  const { rows: [row] } = await pool.query<CardRow>(
    "UPDATE cards SET is_done = $1 WHERE id = $2 RETURNING id, title, is_done, is_urgent",
    [isDone, id]
  );
  return row && toCard(row);
}
