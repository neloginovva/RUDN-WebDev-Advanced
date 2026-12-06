import cookieParser from "cookie-parser";
import express, { type ErrorRequestHandler } from "express";
import { authRouter } from "./routes/auth.routes.ts";
import { cardsRouter } from "./routes/cards.routes.ts";

const app = express();

const PORT = 3001;

app.use(cookieParser());
app.use("/auth", authRouter);
app.use("/cards", cardsRouter);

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
