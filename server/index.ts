import express, { type ErrorRequestHandler } from "express";
import { pool } from "./db/pool.ts";
import { cardsRouter } from "./routes/cards.routes.ts";

const app = express();

const PORT = 3001;

app.use("/cards", cardsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Маршрут не найден" });
});

const handleError: ErrorRequestHandler = (_error, _request, res, _next) => {
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
};
app.use(handleError);

const check = await pool.query("SELECT count(*) FROM cards");
console.log("Карточек в базе:", check.rows[0].count);

app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});
