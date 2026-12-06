import express, { type ErrorRequestHandler } from "express";
import type { Card } from "./types/card.ts";

const app = express();

const PORT = 3001;

app.use(express.json());

const cards: Card[] = [
  {
    id: "1",
    title: "Спроектировать структуру доски",
    isDone: true,
    isUrgent: false
  },
  {
    id: "2",
    title: "Подключить доску к серверу",
    isDone: false,
    isUrgent: true
  },
  {
    id: "3",
    title: "Добавить фильтр выполненных карточек",
    isDone: false,
    isUrgent: false
  }
];

app.get("/cards", (req, res) => {
  res.json(cards);
});

app.post("/cards", (req, res) => {
  const title = req.body?.title;

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      error: "Название карточки не может быть пустым"
    });
  }

  const newCard: Card = {
    id: String(Date.now()),
    title: title.trim(),
    isDone: false,
    isUrgent: false
  };

  cards.push(newCard);

  res.status(201).json(newCard);
});

app.delete("/cards/:id", (req, res) => {
  const id = req.params.id;
  const index = cards.findIndex(card => card.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Карточка не найдена" });
  }

  const [removed] = cards.splice(index, 1);
  res.status(200).json(removed);
});

app.use((req, res) => {
  res.status(404).json({ error: "Маршрут не найден" });
});

const handleError: ErrorRequestHandler = (_error, _request, res, _next) => {
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
};
app.use(handleError);

app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});
