import React from "react";
import styles from "./TrigonometryPopup.module.scss";

export const TrigonometryPopup = ({
  isHypEnabled,
  isInverseMode,
  onToggleHyp,
  onToggleInverse,
  onTrigFunction,
}) => {
  const trigFunctions = ["sin", "cos", "tan", "cot", "csc", "sec"];

  const getFunctionDisplayName = (func) => {
    if (isHypEnabled) {
      return isInverseMode
        ? `a${func}h` // asinh, acosh, etc.
        : `${func}h`; // sinh, cosh, etc.
    }
    return isInverseMode
      ? `a${func}` // asin, acos, etc.
      : func; // sin, cos, etc.
  };

  const handleButtonClick = (e, func) => {
    e.stopPropagation();
    onTrigFunction(func, isInverseMode, isHypEnabled);
  };

  const handleToggleClick = (e, toggleFunction) => {
    e.stopPropagation();
    toggleFunction();
  };

  return (
    <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
      <div className={styles.popupContent}>
        <div className={styles.popupTrigGrid}>
          <button
            className={`${styles.toggleButton} ${
              isInverseMode ? styles.active : ""
            }`}
            onClick={(e) => handleToggleClick(e, onToggleInverse)}
            title="Обратные функции"
          >
            2nd
          </button>
          <button
            className={`${styles.toggleButton} ${
              isHypEnabled ? styles.active : ""
            }`}
            onClick={(e) => handleToggleClick(e, onToggleHyp)}
            title="Гиперболические функции"
          >
            hyp
          </button>

          {trigFunctions.map((func) => (
            <button
              key={func}
              onClick={(e) => handleButtonClick(e, func)}
              className={styles.popupButton}
              title={getFunctionTitle(func, isInverseMode, isHypEnabled)}
            >
              {getFunctionDisplayName(func)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// Вспомогательная функция для подсказок
const getFunctionTitle = (func, isInverse, isHyperbolic) => {
  if (isHyperbolic) {
    return isInverse
      ? `Обратная гиперболическая ${func}`
      : `Гиперболическая ${func}`;
  }
  return isInverse ? `Обратная ${func}` : `Тригонометрическая ${func}`;
};
