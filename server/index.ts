import express from "express";

const app = express();

const PORT = 3001;

app.use(express.json());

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

// Получение всех карточек
app.get("/cards", (req, res) => {
  res.json(cards);
});

// Создание новой карточки
app.post("/cards", (req, res) => {
  const { title } = req.body;

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      error: "Название карточки не может быть пустым"
    });
  }

  const newCard = {
    id: String(Date.now()),
    title: title.trim(),
    isDone: false,
    isUrgent: false
  };

  cards.push(newCard);

  res.status(201).json(newCard);
});

app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});