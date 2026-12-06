import express, { type ErrorRequestHandler } from "express";
import { addCard, listCards, removeCard } from "./controllers/cards.controller.ts";

const app = express();

const PORT = 3001;

app.use(express.json());

app.get("/cards", listCards);
app.post("/cards", addCard);
app.delete("/cards/:id", removeCard);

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
