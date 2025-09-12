import React from "react";
import styles from "./FunctionsPopup.module.scss";

export const FunctionsPopup = ({
  onAbsolute,
  onCeil,
  onFloor,
  onRandom,
  onDmsDeg,
}) => {
  // Останавливаем всплытие события, чтобы попап не закрывался
  const handleButtonClick = (e, handler, convertToDms = null) => {
    e.stopPropagation();
    if (convertToDms !== null) {
      handler(convertToDms);
    } else {
      handler();
    }
  };

  return (
    <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
      <div className={styles.popupContent}>
        <div className={styles.popupFuncGrid}>
          <button
            onClick={(e) => handleButtonClick(e, onAbsolute)}
            className={styles.popupButton}
            title="Абсолютное значение"
          >
            |x|
          </button>
          <button
            onClick={(e) => handleButtonClick(e, onCeil)}
            className={styles.popupButton}
            title="Округление вверх"
          >
            ⌈x⌉
          </button>
          <button
            onClick={(e) => handleButtonClick(e, onFloor)}
            className={styles.popupButton}
            title="Округление вниз"
          >
            ⌊x⌋
          </button>
          <button
            onClick={(e) => handleButtonClick(e, onRandom)}
            className={styles.popupButton}
            title="Случайное число (0-1)"
          >
            rand
          </button>
          <button
            onClick={(e) => handleButtonClick(e, onDmsDeg, true)}
            className={styles.popupButton}
            title="Градусы в DMS"
          >
            →dms
          </button>
          <button
            onClick={(e) => handleButtonClick(e, onDmsDeg, false)}
            className={styles.popupButton}
            title="DMS в градусы"
          >
            →deg
          </button>
        </div>
      </div>
    </div>
  );
};
