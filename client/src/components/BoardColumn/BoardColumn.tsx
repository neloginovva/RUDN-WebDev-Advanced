import { useState } from "react";
import type { Card } from "../../types/card";
import { BoardCard } from "../BoardCard/BoardCard";
import { deleteCard } from "../../api/cards";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import styles from "./BoardColumn.module.css";

type Props = {
  cards: Card[];
};

export function BoardColumn(props: Props) {
  const [hideDone, setHideDone] = useState(false);
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: deleteCard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
    onError: () => {
      alert("Не удалось удалить карточку");
    },
  });

  const visibleCards = hideDone ? props.cards.filter((card) => !card.isDone) : props.cards;

  return (
    <section className={styles.column}>
      <h2 className={styles.title}>К выполнению</h2>
      <button type="button" aria-pressed={hideDone} onClick={() => setHideDone(!hideDone)}>
        Скрыть выполненные
      </button>
      <div className={styles.cards}>
        {visibleCards.map(card => (
          <BoardCard
            key={card.id}
            title={card.title}
            isDone={card.isDone}
            id={card.id}
            onDelete={() => deleteMutation.mutate(card.id)}
          />
        ))}
      </div>
    </section>
  );
}
