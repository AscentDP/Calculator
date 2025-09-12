import React, { useState } from "react";
import styles from "./ScientificCalculator.module.scss";
import { ReactComponent as DeleteIcon } from "../../assets/icons/delete_ico.svg";
import { ReactComponent as FunctionIcon } from "../../assets/icons/function_button_ico.svg";
import { Display } from "../../components/Display/Display";
import { HistorySection } from "../../components/HistorySection/HistorySection";
import { TrigonometryPopup } from "../../components/TrigonometryPopup/TrigonometryPopup";
import { FunctionsPopup } from "../../components/FunctionsPopup/FunctionsPopup";

import { useCalculatorOperations } from "../../utils/useCalculatorOperations";

const ScientificCalculator = () => {
  const [trigInverseMode, setTrigInverseMode] = useState(false);
  const [trigHypEnabled, setTrigHypEnabled] = useState(false);

  const calculator = useCalculatorOperations();

  return (
    <div className={styles.calculatorWrapper}>
      <div className={styles.calculatorContent}>
        <div className={styles.calculatorSection}>
          <Display
            fullFormula={calculator.fullFormula}
            displayValue={calculator.displayValue}
            isVisible={calculator.isVisible}
          />

          <div className={styles.upperButtons}>
            {/* Тригонометрия попап */}
            <div
              ref={calculator.trigButtonRef}
              onClick={() =>
                calculator.setShowTrigonometryPopup(
                  !calculator.showTrigonometryPopup
                )
              }
              className={`${styles.functionButton} ${
                calculator.showTrigonometryPopup
                  ? styles.functionButtonActive
                  : ""
              }`}
            >
              <FunctionIcon className={styles.upperButtonIcon} />
              Тригонометрия ∨
            </div>

            {/* Функции попап */}
            <div
              ref={calculator.funcButtonRef}
              onClick={() =>
                calculator.setShowFunctionsPopup(!calculator.showFunctionsPopup)
              }
              className={`${styles.functionButton} ${
                calculator.showFunctionsPopup ? styles.functionButtonActive : ""
              }`}
            >
              <FunctionIcon className={styles.upperButtonIcon} />
              Функция ∨
            </div>

            {calculator.showTrigonometryPopup && (
              <TrigonometryPopup
                isHypEnabled={trigHypEnabled}
                isInverseMode={trigInverseMode}
                onToggleHyp={() => setTrigHypEnabled(!trigHypEnabled)}
                onToggleInverse={() => setTrigInverseMode(!trigInverseMode)}
                onTrigFunction={calculator.handleTrigonometricFunction}
              />
            )}

            {calculator.showFunctionsPopup && (
              <FunctionsPopup
                onAbsolute={calculator.handleAbsolute}
                onCeil={calculator.handleCeil}
                onFloor={calculator.handleFloor}
                onRandom={calculator.handleRandom}
                onDmsDeg={calculator.handleDmsDeg}
              />
            )}
          </div>

          <div className={styles.buttonsGrid}>
            <button
              onClick={() =>
                calculator.setIsSecondFunction(!calculator.isSecondFunction)
              }
              className={`${styles.calcButton} ${
                calculator.isSecondFunction ? styles.active : ""
              }`}
            >
              2nd
            </button>
            <button onClick={calculator.handlePi} className={styles.calcButton}>
              π
            </button>
            <button onClick={calculator.handleE} className={styles.calcButton}>
              e
            </button>
            <button onClick={calculator.clearAll} className={styles.calcButton}>
              C
            </button>
            <button
              onClick={calculator.handleDelete}
              className={styles.calcButton}
            >
              <DeleteIcon className={styles.deleteIcon} />
            </button>

            <button
              onClick={
                calculator.isSecondFunction
                  ? calculator.handleCubeWithBrackets
                  : calculator.handleSquareWithBrackets
              }
              className={styles.calcButton}
              title={calculator.isSecondFunction ? "x³" : "x²"}
            >
              {calculator.isSecondFunction ? (
                <p className={styles.powerNumber}>
                  x<span className={styles.superscript}>3</span>
                </p>
              ) : (
                "x²"
              )}
            </button>
            <button
              onClick={calculator.handleReciprocal}
              className={styles.calcButton}
            >
              1/x
            </button>
            <button
              onClick={calculator.handleAbsWithBrackets}
              className={styles.calcButton}
              title="Абсолютное значение"
            >
              |x|
            </button>
            <button
              onClick={calculator.handleExp}
              className={styles.calcButton}
            >
              exp
            </button>
            <button
              onClick={calculator.handleModulo}
              className={styles.calcButton}
            >
              mod
            </button>

            <button
              onClick={
                calculator.isSecondFunction
                  ? calculator.handleCubeRootWithBrackets
                  : calculator.handleSquareRootWithBrackets
              }
              className={styles.calcButton}
              title={calculator.isSecondFunction ? "³√x" : "√x"}
            >
              {calculator.isSecondFunction ? (
                <p className={styles.powerNumber}>
                  <span className={styles.superscript}>3</span>√x
                </p>
              ) : (
                "√x"
              )}
            </button>
            <button
              onClick={() => calculator.handleParenthesis("(")}
              className={styles.calcButton}
            >
              (
            </button>
            <button
              onClick={() => calculator.handleParenthesis(")")}
              className={styles.calcButton}
            >
              )
            </button>
            <button
              onClick={calculator.handleFactorial}
              className={styles.calcButton}
            >
              n!
            </button>
            <button
              onClick={() => calculator.handleOperation("/")}
              className={styles.calcButton}
            >
              /
            </button>

            <button
              onClick={
                calculator.isSecondFunction
                  ? calculator.handleYRootWithBrackets
                  : calculator.handlePowerWithBrackets
              }
              className={styles.calcButton}
              title={calculator.isSecondFunction ? "ʸ√x" : "xʸ"}
            >
              {calculator.isSecondFunction ? (
                <p className={styles.powerNumber}>
                  <span className={styles.superscript}>y</span>√x
                </p>
              ) : (
                <p className={styles.powerNumber}>
                  x<span className={styles.superscript}>y</span>
                </p>
              )}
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
              *
            </button>

            <button
              onClick={calculator.handleTenPower}
              className={styles.calcButton}
            >
              {calculator.isSecondFunction ? (
                <p className={styles.powerNumber}>
                  2<span className={styles.superscript}>x</span>
                </p>
              ) : (
                <p className={styles.powerNumber}>
                  10<span className={styles.superscript}>x</span>
                </p>
              )}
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
              onClick={
                calculator.isSecondFunction
                  ? calculator.handleLogBaseYWithBrackets
                  : calculator.handleLogWithBrackets
              }
              className={styles.calcButton}
              title={calculator.isSecondFunction ? "logʸx" : "log"}
            >
              {calculator.isSecondFunction ? "logyx" : "log"}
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
              onClick={
                calculator.isSecondFunction
                  ? calculator.handleEPowerWithBrackets
                  : calculator.handleLnWithBrackets
              }
              className={styles.calcButton}
              title={calculator.isSecondFunction ? "eˣ" : "ln"}
            >
              {calculator.isSecondFunction ? (
                <p className={styles.powerNumber}>
                  e<span className={styles.superscript}>x</span>
                </p>
              ) : (
                "ln"
              )}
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
              onClick={() => {
                // Автоматически определяем тип вычисления
                if (
                  calculator.currentInput.includes("(") ||
                  calculator.currentInput.match(/[a-zA-Z]/)
                ) {
                  calculator.handleExpressionEvaluation();
                } else {
                  calculator.handleEquals();
                }
              }}
              className={`${styles.calcButton} ${styles.active}`}
              title="Вычислить выражение"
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

export default ScientificCalculator;
