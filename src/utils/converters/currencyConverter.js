import { CURRENCY_INFO, getCurrencySymbol } from "../constants/currencyInfo";

export const fetchExchangeRates = async () => {
  try {
    const response = await fetch(
      "https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_0bwQZ3w3vV8Jq6Y7X6p6z6p6z6p6z6p6z6p6z6p&base_currency=USD"
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (!data.data) {
      throw new Error("Invalid API response format");
    }

    return data.data;
  } catch (error) {
    console.error("Ошибка загрузки курсов валют:", error);

    // Возвращаем запасные курсы с большим количеством валют
    return {
      USD: 1,
      EUR: 0.93,
      GBP: 0.79,
      JPY: 148.5,
      CAD: 1.36,
      AUD: 1.52,
      CHF: 0.88,
      CNY: 7.18,
      INR: 83.2,
      BRL: 4.95,
      MXN: 17.2,
      KRW: 1320,
      TRY: 31.8,
      SAR: 3.75,
      AED: 3.67,
      RUB: 92.5,
      UAH: 36.8,
      KZT: 467.3,
      PLN: 4.23,
      SEK: 10.45,
      NOK: 10.12,
      DKK: 6.88,
      HKD: 7.83,
      SGD: 1.35,
      NZD: 1.67,
      ZAR: 18.9,
      THB: 35.6,
      IDR: 15680,
      MYR: 4.72,
      PHP: 56.3,
      VND: 24350,
    };
  }
};

export const convertCurrency = (
  amount,
  fromCurrency,
  toCurrency,
  exchangeRates = {}
) => {
  // Проверка входных данных
  if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
    return "0.00";
  }

  if (fromCurrency === toCurrency) {
    return parseFloat(amount).toFixed(2);
  }

  // Проверка наличия курсов
  if (!exchangeRates || Object.keys(exchangeRates).length === 0) {
    return "0.00";
  }

  const numericAmount = parseFloat(amount);

  try {
    // Конвертация через USD как базовую валюту
    let result;

    if (fromCurrency === "USD") {
      const rate = exchangeRates[toCurrency] || 1;
      result = numericAmount * rate;
    } else if (toCurrency === "USD") {
      const rate = exchangeRates[fromCurrency] || 1;
      result = numericAmount / rate;
    } else {
      // Конвертация между двумя не-USD валютами
      const fromRate = exchangeRates[fromCurrency] || 1;
      const toRate = exchangeRates[toCurrency] || 1;

      if (fromRate === 0) {
        throw new Error("Нулевой курс для исходной валюты");
      }

      const amountInUSD = numericAmount / fromRate;
      result = amountInUSD * toRate;
    }

    // Форматирование результата
    return result.toFixed(2);
  } catch (error) {
    console.error("Ошибка конвертации:", error);
    return "Ошибка";
  }
};

// Реэкспорт функции из currencyInfo для удобства
export { getCurrencySymbol };

// Вспомогательная функция для получения актуального курса
export const getExchangeRate = (fromCurrency, toCurrency, exchangeRates) => {
  if (fromCurrency === toCurrency) return 1;

  if (fromCurrency === "USD") {
    return exchangeRates[toCurrency] || 1;
  }

  if (toCurrency === "USD") {
    return 1 / (exchangeRates[fromCurrency] || 1);
  }

  const fromRate = exchangeRates[fromCurrency] || 1;
  const toRate = exchangeRates[toCurrency] || 1;

  return toRate / fromRate;
};
