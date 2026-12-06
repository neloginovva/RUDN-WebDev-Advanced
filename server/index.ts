import express, { type ErrorRequestHandler } from "express";
import { createCard, deleteCard, getCards } from "./services/cards.service.ts";

const app = express();

const PORT = 3001;

app.use(express.json());

app.get("/cards", async (_req, res) => {
  res.json(await getCards());
});

app.post("/cards", async (req, res) => {
  const title = req.body?.title;

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      error: "Название карточки не может быть пустым"
    });
  }

  const newCard = await createCard(title);

  res.status(201).json(newCard);
});

app.delete("/cards/:id", async (req, res) => {
  const removed = await deleteCard(req.params.id);

  if (!removed) {
    return res.status(404).json({ error: "Карточка не найдена" });
  }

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
