import React from "react";
import styles from "./Display.module.scss";

export const Display = ({ fullFormula, displayValue, isVisible }) => (
  <>
    <div
      className={`${styles.formulaDisplay} ${
        fullFormula ? styles.formulaDisplayVisible : ""
      }`}
    >
      <p className={styles.fullFormula}>{fullFormula}</p>
    </div>
    <div
      className={`${styles.display} ${isVisible ? styles.displayVisible : ""}`}
    >
      <p className={styles.formula}>{displayValue}</p>
    </div>
  </>
);
