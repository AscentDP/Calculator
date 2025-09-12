// Расширенная версия парсера с улучшенной поддержкой функций и скобок
const supportedFunctions = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  asin: Math.asin,
  acos: Math.acos,
  atan: Math.atan,
  sinh: Math.sinh,
  cosh: Math.cosh,
  tanh: Math.tanh,
  asinh: Math.asinh,
  acosh: Math.acosh,
  atanh: Math.atanh,
  sqrt: Math.sqrt,
  cbrt: Math.cbrt,
  abs: Math.abs,
  exp: Math.exp,
  log: Math.log10,
  ln: Math.log,
  floor: Math.floor,
  ceil: Math.ceil,
  pi: () => Math.PI,
  e: () => Math.E,
};

// Константы для преобразования градусов в радианы
const degToRad = (degrees) => (degrees * Math.PI) / 180;

// Функции, которые работают с градусами вместо радиан
const trigonometricFunctionsDeg = {
  sind: (x) => Math.sin(degToRad(x)),
  cosd: (x) => Math.cos(degToRad(x)),
  tand: (x) => Math.tan(degToRad(x)),
  asind: (x) => (Math.asin(x) * 180) / Math.PI,
  acosd: (x) => (Math.acos(x) * 180) / Math.PI,
  atand: (x) => (Math.atan(x) * 180) / Math.PI,
};

// Объединяем все функции
const allFunctions = { ...supportedFunctions, ...trigonometricFunctionsDeg };

export const parseExpression = (expression) => {
  let processedExpr = expression.replace(/\s+/g, "").toLowerCase();

  // Заменяем константы
  processedExpr = processedExpr.replace(/π/g, Math.PI.toString());
  processedExpr = processedExpr.replace(/pi/g, Math.PI.toString());
  processedExpr = processedExpr.replace(/e/g, Math.E.toString());

  // Заменяем специальные символы
  processedExpr = processedExpr.replace(/√/g, "sqrt");
  processedExpr = processedExpr.replace(/²/g, "^2");
  processedExpr = processedExpr.replace(/³/g, "^3");

  // Обрабатываем неявное умножение, например: 2(3) → 2*(3), sin(2)(3) → sin(2)*(3)
  processedExpr = processedExpr.replace(/(\d)(\()/g, "$1*$2");
  processedExpr = processedExpr.replace(/(\))(\d)/g, "$1*$2");
  processedExpr = processedExpr.replace(/(\))(\()/g, "$1*$2");
  processedExpr = processedExpr.replace(/([a-zA-Z]+)\(/g, "$1(");

  const tokens = [];
  let currentToken = "";
  let i = 0;

  while (i < processedExpr.length) {
    const char = processedExpr[i];

    // Проверяем, является ли текущая позиция началом функции
    let isFunction = false;
    for (const funcName of Object.keys(allFunctions)) {
      if (processedExpr.startsWith(funcName + "(", i)) {
        if (currentToken) {
          tokens.push(currentToken);
          currentToken = "";
        }
        tokens.push(funcName);
        tokens.push("(");
        i += funcName.length + 1;
        isFunction = true;
        break;
      }
    }

    if (isFunction) continue;

    if ("+-*/^(),".includes(char)) {
      if (currentToken) {
        tokens.push(currentToken);
        currentToken = "";
      }
      tokens.push(char);
      i++;
    } else {
      currentToken += char;
      i++;
    }
  }

  if (currentToken) {
    tokens.push(currentToken);
  }

  const output = [];
  const operators = [];
  const functionStack = [];

  const precedence = {
    "+": 1,
    "-": 1,
    "*": 2,
    "/": 2,
    "^": 3,
  };

  const isOperator = (token) => ["+", "-", "*", "/", "^"].includes(token);
  const isNumber = (token) => !isNaN(parseFloat(token)) && isFinite(token);
  const isFunctionToken = (token) => allFunctions[token] !== undefined;

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];

    if (isNumber(token)) {
      output.push(parseFloat(token));
    } else if (isFunctionToken(token)) {
      functionStack.push(token);
    } else if (isOperator(token)) {
      while (
        operators.length > 0 &&
        operators[operators.length - 1] !== "(" &&
        precedence[operators[operators.length - 1]] >= precedence[token]
      ) {
        output.push(operators.pop());
      }
      operators.push(token);
    } else if (token === "(") {
      operators.push(token);
    } else if (token === ")") {
      while (operators.length > 0 && operators[operators.length - 1] !== "(") {
        output.push(operators.pop());
      }
      if (operators[operators.length - 1] === "(") {
        operators.pop();
      }
      if (functionStack.length > 0) {
        output.push(functionStack.pop());
      }
    } else if (token === ",") {
      while (operators.length > 0 && operators[operators.length - 1] !== "(") {
        output.push(operators.pop());
      }
    }
  }

  while (operators.length > 0) {
    output.push(operators.pop());
  }

  return output;
};

export const evaluateRPN = (rpnTokens) => {
  const stack = [];

  for (const token of rpnTokens) {
    if (typeof token === "number") {
      stack.push(token);
    } else if (allFunctions[token]) {
      // Функция
      const arg = stack.pop();

      // Проверка домена для обратных тригонометрических функций
      if (
        (token === "asin" ||
          token === "acos" ||
          token === "asind" ||
          token === "acosd") &&
        (arg < -1 || arg > 1)
      ) {
        throw new Error("Domain error: value must be between -1 and 1");
      }

      if (token === "acosh" && arg < 1) {
        throw new Error("Domain error: value must be >= 1");
      }

      if ((token === "atanh" || token === "acoth") && Math.abs(arg) >= 1) {
        throw new Error("Domain error: |value| must be < 1");
      }

      const result = allFunctions[token](arg);
      stack.push(result);
    } else {
      // Оператор
      const b = stack.pop();
      const a = stack.pop();

      switch (token) {
        case "+":
          stack.push(a + b);
          break;
        case "-":
          stack.push(a - b);
          break;
        case "*":
          stack.push(a * b);
          break;
        case "/":
          if (b === 0) throw new Error("Division by zero");
          stack.push(a / b);
          break;
        case "^":
          stack.push(Math.pow(a, b));
          break;
        default:
          throw new Error(`Unknown operator: ${token}`);
      }
    }
  }

  if (stack.length !== 1) {
    throw new Error("Invalid expression");
  }

  return stack[0];
};

export const evaluateExpression = (expression) => {
  try {
    if (!expression.trim()) {
      throw new Error("Empty expression");
    }

    // Проверяем сбалансированность скобок
    const bracketCount =
      (expression.match(/\(/g) || []).length -
      (expression.match(/\)/g) || []).length;
    if (bracketCount !== 0) {
      throw new Error("Unbalanced parentheses");
    }

    // Проверяем, что выражение не заканчивается на оператор
    if (expression.match(/[+\-*/^]$/)) {
      throw new Error("Expression ends with operator");
    }

    const rpn = parseExpression(expression);
    const result = evaluateRPN(rpn);

    // Округляем для избежания ошибок вычислений с плавающей точкой
    return parseFloat(result.toFixed(12));
  } catch (error) {
    throw new Error(`Error evaluating expression: ${error.message}`);
  }
};
