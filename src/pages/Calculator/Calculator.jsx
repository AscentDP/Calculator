import React, { useState, useEffect } from "react";
import styles from "./Calculator.module.scss";
import { ReactComponent as DeleteIcon } from "../../assets/icons/delete_ico.svg";
import { Display } from "../../components/Display/Display";
import { HistorySection } from "../../components/HistorySection/HistorySection";
import { useCalculatorOperations } from "../../utils/useCalculatorOperations";

const Calculator = () => {
  const calculator = useCalculatorOperations();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className={styles.wrapper}>
      <div className={styles.content}>
        <div className={styles.calculatorSection}>
          <Display
            fullFormula={calculator.fullFormula}
            displayValue={calculator.displayValue}
            isVisible={isVisible}
          />

          <div className={styles.buttons}>
            <button
              onClick={calculator.handlePercentage}
              className={styles.calcButton}
            >
              %
            </button>
            <button
              onClick={calculator.clearEntry}
              className={styles.calcButton}
            >
              CE
            </button>
            <button onClick={calculator.clearAll} className={styles.calcButton}>
              C
            </button>
            <button
              onClick={calculator.handleDelete}
              className={styles.calcButton}
            >
              <DeleteIcon className={styles.icon} />
            </button>

            <button
              onClick={calculator.handleReciprocal}
              className={styles.calcButton}
            >
              1/x
            </button>
            <button
              onClick={calculator.handleSquare}
              className={styles.calcButton}
            >
              x²
            </button>
            <button
              onClick={calculator.handleSquareRoot}
              className={styles.calcButton}
            >
              √x
            </button>
            <button
              onClick={() => calculator.handleOperation("/")}
              className={styles.calcButton}
            >
              ÷
            </button>

            <button
              onClick={() => calculator.handleNumber(7)}
              className={styles.calcButton}
            >
              7
            </button>
            <button
              onClick={() => calculator.handleNumber(8)}
              className={styles.calcButton}
            >
              8
            </button>
            <button
              onClick={() => calculator.handleNumber(9)}
              className={styles.calcButton}
            >
              9
            </button>
            <button
              onClick={() => calculator.handleOperation("*")}
              className={styles.calcButton}
            >
              x
            </button>

            <button
              onClick={() => calculator.handleNumber(4)}
              className={styles.calcButton}
            >
              4
            </button>
            <button
              onClick={() => calculator.handleNumber(5)}
              className={styles.calcButton}
            >
              5
            </button>
            <button
              onClick={() => calculator.handleNumber(6)}
              className={styles.calcButton}
            >
              6
            </button>
            <button
              onClick={() => calculator.handleOperation("-")}
              className={styles.calcButton}
            >
              -
            </button>

            <button
              onClick={() => calculator.handleNumber(1)}
              className={styles.calcButton}
            >
              1
            </button>
            <button
              onClick={() => calculator.handleNumber(2)}
              className={styles.calcButton}
            >
              2
            </button>
            <button
              onClick={() => calculator.handleNumber(3)}
              className={styles.calcButton}
            >
              3
            </button>
            <button
              onClick={() => calculator.handleOperation("+")}
              className={styles.calcButton}
            >
              +
            </button>

            <button
              onClick={calculator.handleToggleSign}
              className={styles.calcButton}
            >
              +/-
            </button>
            <button
              onClick={() => calculator.handleNumber(0)}
              className={styles.calcButton}
            >
              0
            </button>
            <button
              onClick={calculator.handleDecimal}
              className={styles.calcButton}
            >
              .
            </button>
            <button
              onClick={calculator.handleEquals}
              className={`${styles.calcButton} ${styles.active}`}
            >
              =
            </button>
          </div>
        </div>

        <HistorySection
          history={calculator.history}
          clearHistory={calculator.clearHistory}
        />
      </div>
    </div>
  );
};

export default Calculator;
