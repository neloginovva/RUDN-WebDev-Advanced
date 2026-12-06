import express from "express";

const app = express();

const PORT = 3001;

const cards = [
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

app.use((err, req, res, next) => {
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
});

app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});
