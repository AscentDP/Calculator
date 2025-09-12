export const CURRENCY_INFO = {
  USD: {
    name: "Доллар США",
    country: "США",
    symbol: "$",
    code: "USD",
  },
  EUR: {
    name: "Евро",
    country: "Европейский союз",
    symbol: "€",
    code: "EUR",
  },
  GBP: {
    name: "Фунт стерлингов",
    country: "Великобритания",
    symbol: "£",
    code: "GBP",
  },
  JPY: {
    name: "Иена",
    country: "Япония",
    symbol: "¥",
    code: "JPY",
  },
  CAD: {
    name: "Канадский доллар",
    country: "Канада",
    symbol: "CA$",
    code: "CAD",
  },
  AUD: {
    name: "Австралийский доллар",
    country: "Австралия",
    symbol: "A$",
    code: "AUD",
  },
  CHF: {
    name: "Швейцарский франк",
    country: "Швейцария",
    symbol: "CHF",
    code: "CHF",
  },
  CNY: {
    name: "Китайский юань",
    country: "Китай",
    symbol: "¥",
    code: "CNY",
  },
  INR: {
    name: "Индийская рупия",
    country: "Индия",
    symbol: "₹",
    code: "INR",
  },
  BRL: {
    name: "Бразильский реал",
    country: "Бразилия",
    symbol: "R$",
    code: "BRL",
  },
  MXN: {
    name: "Мексиканское песо",
    country: "Мексика",
    symbol: "$",
    code: "MXN",
  },
  KRW: {
    name: "Южнокорейская вона",
    country: "Южная Корея",
    symbol: "₩",
    code: "KRW",
  },
  TRY: {
    name: "Турецкая лира",
    country: "Турция",
    symbol: "₺",
    code: "TRY",
  },
  SAR: {
    name: "Саудовский риял",
    country: "Саудовская Аравия",
    symbol: "﷼",
    code: "SAR",
  },
  AED: {
    name: "Дирхам ОАЭ",
    country: "ОАЭ",
    symbol: "د.إ",
    code: "AED",
  },
  RUB: {
    name: "Российский рубль",
    country: "Россия",
    symbol: "₽",
    code: "RUB",
  },
  UAH: {
    name: "Украинская гривна",
    country: "Украина",
    symbol: "₴",
    code: "UAH",
  },
  KZT: {
    name: "Казахстанский тенге",
    country: "Казахстан",
    symbol: "₸",
    code: "KZT",
  },
  PLN: {
    name: "Польский злотый",
    country: "Польша",
    symbol: "zł",
    code: "PLN",
  },
  SEK: {
    name: "Шведская крона",
    country: "Швеция",
    symbol: "kr",
    code: "SEK",
  },
  NOK: {
    name: "Норвежская крона",
    country: "Норвегия",
    symbol: "kr",
    code: "NOK",
  },
  DKK: {
    name: "Датская крона",
    country: "Дания",
    symbol: "kr",
    code: "DKK",
  },
  HKD: {
    name: "Гонконгский доллар",
    country: "Гонконг",
    symbol: "HK$",
    code: "HKD",
  },
  SGD: {
    name: "Сингапурский доллар",
    country: "Сингапур",
    symbol: "S$",
    code: "SGD",
  },
  NZD: {
    name: "Новозеландский доллар",
    country: "Новая Зеландия",
    symbol: "NZ$",
    code: "NZD",
  },
  ZAR: {
    name: "Южноафриканский рэнд",
    country: "Южная Африка",
    symbol: "R",
    code: "ZAR",
  },
  THB: {
    name: "Тайский бат",
    country: "Таиланд",
    symbol: "฿",
    code: "THB",
  },
  IDR: {
    name: "Индонезийская рупия",
    country: "Индонезия",
    symbol: "Rp",
    code: "IDR",
  },
  MYR: {
    name: "Малайзийский ринггит",
    country: "Малайзия",
    symbol: "RM",
    code: "MYR",
  },
  PHP: {
    name: "Филиппинское песо",
    country: "Филиппины",
    symbol: "₱",
    code: "PHP",
  },
  VND: {
    name: "Вьетнамский донг",
    country: "Вьетнам",
    symbol: "₫",
    code: "VND",
  },
};

// Вспомогательные функции для работы с валютами
export const getCurrencyName = (currencyCode) => {
  return CURRENCY_INFO[currencyCode]?.name || currencyCode;
};

export const getCurrencySymbol = (currencyCode) => {
  return CURRENCY_INFO[currencyCode]?.symbol || currencyCode;
};

export const getCurrencyCountry = (currencyCode) => {
  return CURRENCY_INFO[currencyCode]?.country || "Неизвестно";
};

export const getAllCurrencyCodes = () => {
  return Object.keys(CURRENCY_INFO);
};

export const getCurrencyByCountry = (countryName) => {
  return Object.values(CURRENCY_INFO).find(
    (currency) => currency.country.toLowerCase() === countryName.toLowerCase()
  );
};

// Функция для форматирования денежных значений
export const formatCurrency = (amount, currencyCode, locale = "ru-RU") => {
  const currency = CURRENCY_INFO[currencyCode];
  if (!currency) return `${amount} ${currencyCode}`;

  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch (error) {
    return `${currency.symbol}${amount}`;
  }
};

// Функция для получения флагов (можно использовать с emoji или SVG)
export const getCurrencyFlag = (currencyCode) => {
  const flagEmojis = {
    USD: "🇺🇸",
    EUR: "🇪🇺",
    GBP: "🇬🇧",
    JPY: "🇯🇵",
    CAD: "🇨🇦",
    AUD: "🇦🇺",
    CHF: "🇨🇭",
    CNY: "🇨🇳",
    INR: "🇮🇳",
    BRL: "🇧🇷",
    MXN: "🇲🇽",
    KRW: "🇰🇷",
    TRY: "🇹🇷",
    SAR: "🇸🇦",
    AED: "🇦🇪",
    RUB: "🇷🇺",
    UAH: "🇺🇦",
    KZT: "🇰🇿",
    PLN: "🇵🇱",
    SEK: "🇸🇪",
    NOK: "🇳🇴",
    DKK: "🇩🇰",
    HKD: "🇭🇰",
    SGD: "🇸🇬",
    NZD: "🇳🇿",
    ZAR: "🇿🇦",
    THB: "🇹🇭",
    IDR: "🇮🇩",
    MYR: "🇲🇾",
    PHP: "🇵🇭",
    VND: "🇻🇳",
  };

  return flagEmojis[currencyCode] || "🏳️";
};

// Функция для группировки валют по регионам
export const getCurrenciesByRegion = () => {
  return {
    americas: ["USD", "CAD", "BRL", "MXN"],
    europe: ["EUR", "GBP", "CHF", "PLN", "SEK", "NOK", "DKK"],
    asia: [
      "JPY",
      "CNY",
      "KRW",
      "INR",
      "HKD",
      "SGD",
      "THB",
      "IDR",
      "MYR",
      "PHP",
      "VND",
    ],
    middleEast: ["TRY", "SAR", "AED"],
    oceania: ["AUD", "NZD"],
    africa: ["ZAR"],
    other: ["RUB", "UAH", "KZT"],
  };
};

// Экспорт по умолчанию для обратной совместимости
export default CURRENCY_INFO;
