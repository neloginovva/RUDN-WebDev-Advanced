import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import styles from "./App.module.css";
import { fetchCards } from "./api/cards";

function App() {
  const [hideDone, setHideDone] = useState(false);
  const { data: cards, isLoading, isError } = useQuery({
    queryKey: ["cards", hideDone],
    queryFn: ({ signal }) => fetchCards(hideDone, signal),
    staleTime: 0,
  });

  return (
    <div className={styles.app}>
      <BoardHeader />

      <main className={styles.board}>
        <NewCardForm />

        <div className={styles.columns}>
          {isLoading && <div role="status">Загрузка…</div>}
          {isError && <div role="alert">Не удалось загрузить карточки</div>}
          <BoardColumn
            cards={cards ?? []}
            hideDone={hideDone}
            onToggleHideDone={() => setHideDone((value) => !value)}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
