import React from "react";
import styles from "./HistorySection.module.scss";

export const HistorySection = ({ history, clearHistory }) => (
  <div className={styles.historySection}>
    <div className={styles.historyList}>
      {history.length === 0 ? (
        <div className={styles.emptyHistory}>
          <p>Здесь будут отображаться ваши вычисления</p>
        </div>
      ) : (
        history
          .slice()
          .reverse()
          .map((item, index) => (
            <div key={index} className={styles.historyItem}>
              <div className={styles.historyFormula}>{item.formula}</div>
              <div className={styles.historyResult}>= {item.result}</div>
              <div className={styles.historyTime}>
                {item.timestamp.toLocaleTimeString()}
              </div>
            </div>
          ))
      )}
    </div>
    <button onClick={clearHistory} className={styles.clearHistoryButton}>
      Очистить
    </button>
  </div>
);
