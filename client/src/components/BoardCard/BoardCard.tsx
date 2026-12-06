import { useMutation, useQueryClient } from "@tanstack/react-query";
import { setCardCompletion } from "../../api/cards";
import type { Card } from "../../types/card";
import styles from "./BoardCard.module.css";

type BoardCardProps = {
  title: string;
  isDone: boolean;
  id: string;
  onDelete: (id: string) => void;
};

export function BoardCard({ title, isDone, id, onDelete }: BoardCardProps) {
  const queryClient = useQueryClient();
  const completionMutation = useMutation({
    mutationFn: (nextValue: boolean) => setCardCompletion(id, nextValue),
    onSuccess: (updatedCard) => {
      queryClient.setQueryData<Card[]>(["cards"], (cards) =>
        cards?.map((card) => card.id === updatedCard.id ? updatedCard : card),
      );
      return queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
    onError: () => {
      alert("Не удалось изменить отметку выполнения");
    },
  });

  const handleDelete = () => {
    if (!window.confirm(`Удалить карточку «${title}»?`)) return;
    onDelete(id);
  };

  return (
    <div className={isDone ? styles.isDone : styles.card}>
      <input
        type="checkbox"
        aria-label="Выполнено"
        checked={isDone}
        disabled={completionMutation.isPending}
        onChange={(event) => completionMutation.mutate(event.currentTarget.checked)}
      />
      <span className={styles.title}>{title}</span>
      <button
        className={styles.deleteButton}
        type="button"
        onClick={handleDelete}
        aria-label="Удалить карточку"
      >
        ×
      </button>
    </div>
  );
}
