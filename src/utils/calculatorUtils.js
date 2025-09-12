export const calculate = (a, b, op) => {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b !== 0 ? a / b : "Error";
    case "^":
      return Math.pow(a, b);
    case "%":
      return a % b;
    case "exp":
      return a * Math.pow(10, b);
    case "cube":
      return Math.pow(a, 3);
    case "cubeRoot":
      return Math.cbrt(a);
    case "yRoot":
      return Math.pow(a, 1 / b);
    case "2power":
      return Math.pow(2, a);
    case "logBaseY":
      return Math.log(a) / Math.log(b);
    case "ePower":
      return Math.exp(a);
    default:
      return b;
  }
};

export const handleTrigonometricFunction = (
  func,
  isInverse = false,
  isHyperbolic = false,
  value
) => {
  let result;
  let formulaText;

  if (isHyperbolic) {
    // Гиперболические функции
    switch (func) {
      case "sin":
        result = isInverse ? Math.asinh(value) : Math.sinh(value);
        formulaText = isInverse ? `asinh(${value})` : `sinh(${value})`;
        break;
      case "cos":
        result = isInverse ? Math.acosh(value) : Math.cosh(value);
        formulaText = isInverse ? `acosh(${value})` : `cosh(${value})`;
        break;
      case "tan":
        result = isInverse ? Math.atanh(value) : Math.tanh(value);
        formulaText = isInverse ? `atanh(${value})` : `tanh(${value})`;
        break;
      case "cot":
        if (isInverse) {
          // acoth(x) = atanh(1/x)
          if (value === 0) {
            result = "Error";
            formulaText = "Error: Division by zero";
          } else {
            result = Math.atanh(1 / value);
            formulaText = `acoth(${value})`;
          }
        } else {
          // coth(x) = 1/tanh(x)
          const tanhValue = Math.tanh(value);
          if (tanhValue === 0) {
            result = "Error";
            formulaText = "Error: Division by zero";
          } else {
            result = 1 / tanhValue;
            formulaText = `coth(${value})`;
          }
        }
        break;
      case "csc":
        if (isInverse) {
          // acsch(x) = asinh(1/x)
          if (value === 0) {
            result = "Error";
            formulaText = "Error: Division by zero";
          } else {
            result = Math.asinh(1 / value);
            formulaText = `acsch(${value})`;
          }
        } else {
          // csch(x) = 1/sinh(x)
          const sinhValue = Math.sinh(value);
          if (sinhValue === 0) {
            result = "Error";
            formulaText = "Error: Division by zero";
          } else {
            result = 1 / sinhValue;
            formulaText = `csch(${value})`;
          }
        }
        break;
      case "sec":
        if (isInverse) {
          // asech(x) = acosh(1/x)
          if (value === 0 || value > 1 || value < -1) {
            result = "Error";
            formulaText = "Error: Invalid domain";
          } else {
            result = Math.acosh(1 / value);
            formulaText = `asech(${value})`;
          }
        } else {
          // sech(x) = 1/cosh(x)
          const coshValue = Math.cosh(value);
          if (coshValue === 0) {
            result = "Error";
            formulaText = "Error: Division by zero";
          } else {
            result = 1 / coshValue;
            formulaText = `sech(${value})`;
          }
        }
        break;
      default:
        result = "Error";
        formulaText = "Unknown function";
    }
  } else {
    // Обычные тригонометрические функции (в градусах)
    const radValue = (value * Math.PI) / 180;

    switch (func) {
      case "sin":
        if (isInverse) {
          // asin(x) где x должен быть между -1 и 1
          if (value < -1 || value > 1) {
            result = "Error";
            formulaText = "Error: Domain error";
          } else {
            result = (Math.asin(value) * 180) / Math.PI;
            formulaText = `asin(${value})`;
          }
        } else {
          result = Math.sin(radValue);
          formulaText = `sin(${value}°)`;
        }
        break;
      case "cos":
        if (isInverse) {
          // acos(x) где x должен быть между -1 и 1
          if (value < -1 || value > 1) {
            result = "Error";
            formulaText = "Error: Domain error";
          } else {
            result = (Math.acos(value) * 180) / Math.PI;
            formulaText = `acos(${value})`;
          }
        } else {
          result = Math.cos(radValue);
          formulaText = `cos(${value}°)`;
        }
        break;
      case "tan":
        if (isInverse) {
          result = (Math.atan(value) * 180) / Math.PI;
          formulaText = `atan(${value})`;
        } else {
          // Проверка на особые углы где tan не определен
          if (Math.abs(value % 90) === 45 && Math.abs(value % 180) !== 0) {
            result = "Error";
            formulaText = "Error: Undefined";
          } else {
            result = Math.tan(radValue);
            formulaText = `tan(${value}°)`;
          }
        }
        break;
      case "cot":
        if (isInverse) {
          // acot(x) = 90 - atan(x) для градусов
          result = 90 - (Math.atan(value) * 180) / Math.PI;
          formulaText = `acot(${value})`;
        } else {
          // cot(x) = 1/tan(x)
          const tanValue = Math.tan(radValue);
          if (tanValue === 0) {
            result = "Error";
            formulaText = "Error: Division by zero";
          } else {
            result = 1 / tanValue;
            formulaText = `cot(${value}°)`;
          }
        }
        break;
      case "csc":
        if (isInverse) {
          // acsc(x) = asin(1/x)
          if (value === 0 || Math.abs(value) < 1) {
            result = "Error";
            formulaText = "Error: Domain error";
          } else {
            result = (Math.asin(1 / value) * 180) / Math.PI;
            formulaText = `acsc(${value})`;
          }
        } else {
          // csc(x) = 1/sin(x)
          const sinValue = Math.sin(radValue);
          if (sinValue === 0) {
            result = "Error";
            formulaText = "Error: Division by zero";
          } else {
            result = 1 / sinValue;
            formulaText = `csc(${value}°)`;
          }
        }
        break;
      case "sec":
        if (isInverse) {
          // asec(x) = acos(1/x)
          if (value === 0 || Math.abs(value) < 1) {
            result = "Error";
            formulaText = "Error: Domain error";
          } else {
            result = (Math.acos(1 / value) * 180) / Math.PI;
            formulaText = `asec(${value})`;
          }
        } else {
          // sec(x) = 1/cos(x)
          const cosValue = Math.cos(radValue);
          if (cosValue === 0) {
            result = "Error";
            formulaText = "Error: Division by zero";
          } else {
            result = 1 / cosValue;
            formulaText = `sec(${value}°)`;
          }
        }
        break;
      default:
        result = "Error";
        formulaText = "Unknown function";
    }
  }

  // Обработка ошибок
  if (result === "Error") {
    return { result: "Error", formulaText };
  }

  // Округление для избежания ошибок вычислений с плавающей точкой
  if (typeof result === "number") {
    result = parseFloat(result.toFixed(10));
  }

  return { result, formulaText };
};
