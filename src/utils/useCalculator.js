import { useState, useEffect, useRef } from "react";
import { calculate, handleTrigonometricFunction } from "./calculatorUtils";
import stylesTrig from "../components/TrigonometryPopup/TrigonometryPopup.module.scss";
import stylesFunc from "../components/FunctionsPopup/FunctionsPopup.module.scss";

export const useCalculator = () => {
  const [displayValue, setDisplayValue] = useState("0");
  const [currentInput, setCurrentInput] = useState("");
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [fullFormula, setFullFormula] = useState("");
  const [isSecondFunction, setIsSecondFunction] = useState(false);
  const [history, setHistory] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [showResultFormula, setShowResultFormula] = useState(false);
  const [showTrigonometryPopup, setShowTrigonometryPopup] = useState(false);
  const [showFunctionsPopup, setShowFunctionsPopup] = useState(false);
  const [isHypEnabled, setIsHypEnabled] = useState(false);

  const trigButtonRef = useRef(null);
  const funcButtonRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        trigButtonRef.current &&
        !trigButtonRef.current.contains(event.target) &&
        // Проверяем, что клик не по кнопкам внутри тригонометрического попапа
        !event.target.closest(`.${stylesTrig.popup}`) // общий класс для всех попапов
      ) {
        setShowTrigonometryPopup(false);
      }
      if (
        funcButtonRef.current &&
        !funcButtonRef.current.contains(event.target) &&
        // Проверяем, что клик не по кнопкам внутри функционального попапа
        !event.target.closest(`.${stylesFunc.popup}`) // общий класс для всех попапов
      ) {
        setShowFunctionsPopup(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const addToHistory = (formula, result) => {
    setHistory((prev) => [...prev, { formula, result, timestamp: new Date() }]);
  };

  const clearHistory = () => setHistory([]);

  const updateFormulaDisplay = () => {
    if (showResultFormula) return;

    if (previousValue !== null && operation !== null && currentInput !== "") {
      if (operation === "exp") {
        setFullFormula(`${previousValue}.e + ${currentInput}`);
        setDisplayValue(`${previousValue}.e + ${currentInput}`);
      } else {
        setFullFormula(`${previousValue} ${operation} ${currentInput}`);
        setDisplayValue(currentInput);
      }
    } else if (previousValue !== null && operation !== null) {
      if (operation === "exp") {
        setFullFormula(`${previousValue}.e + 0`);
        setDisplayValue(`${previousValue}.e + 0`);
      } else {
        setFullFormula(`${previousValue} ${operation}`);
        setDisplayValue("0");
      }
    } else if (previousValue !== null) {
      setFullFormula(previousValue.toString());
      setDisplayValue(previousValue.toString());
    } else if (currentInput !== "") {
      setFullFormula(currentInput);
      setDisplayValue(currentInput);
    } else {
      setFullFormula("");
      setDisplayValue("0");
    }
  };

  useEffect(() => {
    updateFormulaDisplay();
  }, [previousValue, operation, currentInput, showResultFormula]);

  const clearEntry = () => {
    setCurrentInput("");
    setDisplayValue("0");
    setShowResultFormula(false);
  };

  const clearAll = () => {
    setDisplayValue("0");
    setCurrentInput("");
    setPreviousValue(null);
    setOperation(null);
    setFullFormula("");
    setShowResultFormula(false);
  };

  return {
    displayValue,
    setDisplayValue,
    currentInput,
    setCurrentInput,
    previousValue,
    setPreviousValue,
    operation,
    setOperation,
    fullFormula,
    setFullFormula,
    isSecondFunction,
    setIsSecondFunction,
    history,
    isVisible,
    showResultFormula,
    setShowResultFormula,
    showTrigonometryPopup,
    setShowTrigonometryPopup,
    showFunctionsPopup,
    setShowFunctionsPopup,
    isHypEnabled,
    setIsHypEnabled,
    trigButtonRef,
    funcButtonRef,
    addToHistory,
    clearHistory,
    clearAll,
    clearEntry,
    calculate,
    handleTrigonometricFunction,
    handleTrigonometricFunction: (func, isInverse, isHyperbolic, value) => {
      return handleTrigonometricFunction(func, isInverse, isHyperbolic, value);
    },
  };
};
