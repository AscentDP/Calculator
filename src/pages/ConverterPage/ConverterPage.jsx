import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import styles from "./ConverterPage.module.scss";
import {
  CONVERTER_TYPES,
  CONVERTER_CONFIGS,
} from "../../utils/constants/converterTypes";
import {
  fetchExchangeRates,
  convertCurrency,
} from "../../utils/converters/currencyConverter";
import {
  convertUnit,
  formatResult,
  getUnitSymbol,
} from "../../utils/converters/unitConverter";
import { CURRENCY_INFO } from "../../utils/constants/currencyInfo";
import { getUnitName } from "../../utils/constants/unitNames"; // Новый импорт

const ConverterPage = () => {
  const [converterType, setConverterType] = useState(CONVERTER_TYPES.LENGTH);
  const [amount, setAmount] = useState("1");
  const [fromUnit, setFromUnit] = useState("");
  const [toUnit, setToUnit] = useState("");
  const [convertedAmount, setConvertedAmount] = useState("0");
  const [exchangeRates, setExchangeRates] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const location = useLocation();

  const currentConfig =
    CONVERTER_CONFIGS[converterType] ||
    CONVERTER_CONFIGS[CONVERTER_TYPES.LENGTH];

  // Инициализация из URL параметров
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const type = searchParams.get("type");

    if (type && CONVERTER_CONFIGS[type]) {
      setConverterType(type);
      setFromUnit(CONVERTER_CONFIGS[type].fromUnit);
      setToUnit(CONVERTER_CONFIGS[type].toUnit);
    } else {
      setFromUnit(currentConfig.fromUnit);
      setToUnit(currentConfig.toUnit);
    }
  }, [location]);

  // Загрузка курсов валют
  useEffect(() => {
    if (converterType === CONVERTER_TYPES.CURRENCY) {
      loadCurrencyRates();
    } else {
      setExchangeRates({});
    }
  }, [converterType]);

  const loadCurrencyRates = async () => {
    try {
      setLoading(true);
      setError("");
      const rates = await fetchExchangeRates();
      setExchangeRates(rates);
    } catch (err) {
      setError("Не удалось загрузить курсы валют");
      console.error("Ошибка загрузки курсов:", err);
    } finally {
      setLoading(false);
    }
  };

  // Конвертация значений
  useEffect(() => {
    if (!fromUnit || !toUnit) return;

    try {
      let result;
      if (converterType === CONVERTER_TYPES.CURRENCY) {
        if (Object.keys(exchangeRates).length === 0) {
          setConvertedAmount("0");
          return;
        }
        result = convertCurrency(amount, fromUnit, toUnit, exchangeRates);
      } else {
        const convertedValue = convertUnit(
          amount,
          fromUnit,
          toUnit,
          converterType
        );
        result = formatResult(convertedValue, converterType);
      }

      setConvertedAmount(result);
    } catch (err) {
      console.error("Ошибка конвертации:", err);
      setConvertedAmount("Ошибка");
    }
  }, [amount, fromUnit, toUnit, exchangeRates, converterType]);

  // Обработчики для цифровой клавиатуры
  const handleNumberClick = (number) => {
    setAmount((prev) => (prev === "0" ? number.toString() : prev + number));
  };

  const handleDecimal = () => {
    if (!amount.includes(".")) setAmount((prev) => prev + ".");
  };

  const handleDelete = () => {
    setAmount((prev) => (prev.length === 1 ? "0" : prev.slice(0, -1)));
  };

  const handleClear = () => setAmount("0");

  const handleAmountChange = (e) => {
    const value = e.target.value;
    if (/^\d*\.?\d*$/.test(value)) setAmount(value === "" ? "0" : value);
  };

  // Функция для отображения названия единицы измерения
  const displayUnitName = (unit) => {
    if (converterType === CONVERTER_TYPES.CURRENCY) {
      // Для валют: код - название
      return `${unit} - ${CURRENCY_INFO[unit]?.name || unit}`;
    } else {
      // Для других единиц: только русское название
      return getUnitName(unit, converterType);
    }
  };

  if (loading) {
    return (
      <div className={styles.converterWrapper}>
        <div className={styles.loading}>Загрузка данных...</div>
      </div>
    );
  }

  return (
    <div className={styles.converterWrapper}>
      <div className={styles.converterContent}>
        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.DataContent}>
          <div className={styles.unitBlock}>
            <div className={styles.unitDisplay}>
              {converterType === CONVERTER_TYPES.CURRENCY && (
                <span className={styles.symbol}>
                  {getUnitSymbol(fromUnit, converterType)}
                </span>
              )}
              <input
                type="text"
                value={amount}
                onChange={handleAmountChange}
                className={styles.amountInput}
                disabled={loading}
              />
            </div>
            <select
              className={styles.unitSelect}
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              disabled={loading}
            >
              {currentConfig.units.map((unit) => (
                <option key={unit} value={unit}>
                  {displayUnitName(unit)}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.unitBlock}>
            <div className={styles.unitDisplay}>
              {converterType === CONVERTER_TYPES.CURRENCY && (
                <span className={styles.symbol}>
                  {getUnitSymbol(toUnit, converterType)}
                </span>
              )}
              {convertedAmount}
            </div>
            <select
              className={styles.unitSelect}
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              disabled={loading}
            >
              {currentConfig.units.map((unit) => (
                <option key={unit} value={unit}>
                  {displayUnitName(unit)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.numPadBlock}>
          <div className={`${styles.numRow} ${styles.row2cols}`}>
            <button
              className={`${styles.numButton} ${styles.controlButton}`}
              onClick={handleClear}
              disabled={loading}
            >
              CE
            </button>
            <button
              className={`${styles.numButton} ${styles.controlButton}`}
              onClick={handleDelete}
              disabled={loading}
            >
              DEL
            </button>
          </div>

          <div className={`${styles.numRow} ${styles.row3cols}`}>
            {[7, 8, 9].map((num) => (
              <button
                key={num}
                className={styles.numButton}
                onClick={() => handleNumberClick(num)}
                disabled={loading}
              >
                {num}
              </button>
            ))}
          </div>

          <div className={`${styles.numRow} ${styles.row3cols}`}>
            {[4, 5, 6].map((num) => (
              <button
                key={num}
                className={styles.numButton}
                onClick={() => handleNumberClick(num)}
                disabled={loading}
              >
                {num}
              </button>
            ))}
          </div>

          <div className={`${styles.numRow} ${styles.row3cols}`}>
            {[1, 2, 3].map((num) => (
              <button
                key={num}
                className={styles.numButton}
                onClick={() => handleNumberClick(num)}
                disabled={loading}
              >
                {num}
              </button>
            ))}
          </div>

          <div className={`${styles.numRow} ${styles.row2cols}`}>
            <button
              className={styles.numButton}
              onClick={() => handleNumberClick(0)}
              disabled={loading}
            >
              0
            </button>
            <button
              className={styles.numButton}
              onClick={handleDecimal}
              disabled={loading}
            >
              .
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConverterPage;
