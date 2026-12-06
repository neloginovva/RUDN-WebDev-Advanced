import { json, Router } from "express";
import { addCard, listCards, removeCard, updateCardCompletion } from "../controllers/cards.controller.ts";
import { validateCardCompletion } from "../middleware/validateCardCompletion.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";

export const cardsRouter = Router();

cardsRouter.get("/", listCards);
cardsRouter.post("/", json(), validateNewCard, addCard);
cardsRouter.patch("/:id", validateCardCompletion, updateCardCompletion);
cardsRouter.delete("/:id", removeCard);
