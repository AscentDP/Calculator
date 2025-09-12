// Базовые единицы измерения для каждого типа
export const BASE_UNITS = {
  LENGTH: "m", // метр
  VOLUME: "L", // литр
  WEIGHT: "kg", // килограмм
  SQUARE: "m²", // квадратный метр
  SPEED: "m/s", // метр в секунду
  TIME: "s", // секунда
  POWER: "W", // ватт
  DATA: "B", // байт
  PRESSURE: "Pa", // паскаль
  ANGLE: "rad", // радиан
  ENERGY: "J", // джоуль
};

// Коэффициенты преобразования для всех единиц
export const CONVERSION_FACTORS = {
  // Длина (к метрам)
  LENGTH: {
    m: 1,
    cm: 0.01,
    mm: 0.001,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
    yd: 0.9144,
    mi: 1609.34,
    nmi: 1852,
  },

  // Объем (к литрам)
  VOLUME: {
    L: 1,
    mL: 0.001,
    "m³": 1000,
    "cm³": 0.001,
    "mm³": 0.000001,
    gal: 3.78541,
    qt: 0.946353,
    pt: 0.473176,
    cup: 0.236588,
  },

  // Вес (к килограммам)
  WEIGHT: {
    kg: 1,
    g: 0.001,
    mg: 0.000001,
    t: 1000,
    lb: 0.453592,
    oz: 0.0283495,
    ct: 0.0002,
  },

  // Площадь (к квадратным метрам)
  SQUARE: {
    "m²": 1,
    "cm²": 0.0001,
    "mm²": 0.000001,
    "km²": 1000000,
    ha: 10000,
    acre: 4046.86,
    "in²": 0.00064516,
    "ft²": 0.092903,
    "yd²": 0.836127,
  },

  // Температура (особая логика)
  TEMPERATURE: {
    // Для температуры используем специальные функции
    "°C": null,
    "°F": null,
    K: null,
    "°R": null,
  },

  // Скорость (к м/с)
  SPEED: {
    "m/s": 1,
    "km/h": 0.277778,
    mph: 0.44704,
    knot: 0.514444,
    "ft/s": 0.3048,
  },

  // Время (к секундам)
  TIME: {
    s: 1,
    ms: 0.001,
    min: 60,
    h: 3600,
    d: 86400,
    week: 604800,
    month: 2592000, // 30 дней
    year: 31536000, // 365 дней
  },

  // Мощность (к ваттам)
  POWER: {
    W: 1,
    kW: 1000,
    MW: 1000000,
    hp: 745.7,
    "kcal/s": 4184,
  },

  // Данные (к байтам)
  DATA: {
    B: 1,
    KB: 1024,
    MB: 1048576,
    GB: 1073741824,
    TB: 1099511627776,
    PB: 1125899906842624,
  },

  // Давление (к паскалям)
  PRESSURE: {
    Pa: 1,
    kPa: 1000,
    MPa: 1000000,
    bar: 100000,
    atm: 101325,
    mmHg: 133.322,
    psi: 6894.76,
  },

  // Углы (к радианам)
  ANGLE: {
    rad: 1,
    deg: 0.0174533,
    grad: 0.01570796,
    arcmin: 0.000290888,
    arcsec: 0.00000484814,
  },

  // Энергия (к джоулям)
  ENERGY: {
    J: 1,
    kJ: 1000,
    MJ: 1000000,
    kcal: 4184,
    kWh: 3600000,
    eV: 1.60218e-19,
  },
};

// Специальные функции для конвертации температур
const temperatureConversions = {
  // Все конвертации через Цельсий
  "°C": {
    "°F": (c) => (c * 9) / 5 + 32,
    K: (c) => c + 273.15,
    "°R": (c) => ((c + 273.15) * 9) / 5,
  },
  "°F": {
    "°C": (f) => ((f - 32) * 5) / 9,
    K: (f) => ((f - 32) * 5) / 9 + 273.15,
    "°R": (f) => f + 459.67,
  },
  K: {
    "°C": (k) => k - 273.15,
    "°F": (k) => ((k - 273.15) * 9) / 5 + 32,
    "°R": (k) => (k * 9) / 5,
  },
  "°R": {
    "°C": (r) => ((r - 491.67) * 5) / 9,
    "°F": (r) => r - 459.67,
    K: (r) => (r * 5) / 9,
  },
};

// Универсальная функция конвертации
export const convertUnit = (amount, fromUnit, toUnit, converterType) => {
  if (fromUnit === toUnit) return parseFloat(amount);

  const value = parseFloat(amount);

  // Особый случай для температуры
  if (converterType === "TEMPERATURE") {
    if (fromUnit === toUnit) return value;

    // Прямая конвертация если есть функция
    if (
      temperatureConversions[fromUnit] &&
      temperatureConversions[fromUnit][toUnit]
    ) {
      return temperatureConversions[fromUnit][toUnit](value);
    }

    // Конвертация через Цельсий
    let inCelsius;
    if (fromUnit === "°C") inCelsius = value;
    else if (fromUnit === "°F") inCelsius = ((value - 32) * 5) / 9;
    else if (fromUnit === "K") inCelsius = value - 273.15;
    else if (fromUnit === "°R") inCelsius = ((value - 491.67) * 5) / 9;
    else return value;

    if (toUnit === "°C") return inCelsius;
    if (toUnit === "°F") return (inCelsius * 9) / 5 + 32;
    if (toUnit === "K") return inCelsius + 273.15;
    if (toUnit === "°R") return ((inCelsius + 273.15) * 9) / 5;

    return value;
  }

  // Обычная конвертация через базовую единицу
  const factors = CONVERSION_FACTORS[converterType];
  if (!factors || !factors[fromUnit] || !factors[toUnit]) {
    return value;
  }

  const amountInBase = value * factors[fromUnit];
  return amountInBase / factors[toUnit];
};

// Функция для форматирования результата
export const formatResult = (value, converterType) => {
  if (converterType === "TEMPERATURE") {
    return value.toFixed(2);
  }

  // Для очень больших или очень маленьких чисел используем экспоненциальную запись
  if (Math.abs(value) > 1000000 || (Math.abs(value) < 0.0001 && value !== 0)) {
    return value.toExponential(4);
  }

  return value.toFixed(6);
};

// Получение символа единицы измерения
export const getUnitSymbol = (unit, converterType) => {
  // Можно добавить кастомные символы если нужно
  const customSymbols = {
    "m²": "m²",
    "cm²": "cm²",
    "mm²": "mm²",
    "km²": "km²",
    "in²": "in²",
    "ft²": "ft²",
    "yd²": "yd²",
    "m/s": "m/s",
    "km/h": "km/h",
    mph: "mph",
  };

  return customSymbols[unit] || unit;
};
