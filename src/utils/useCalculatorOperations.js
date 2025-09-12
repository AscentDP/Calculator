import { useCalculator } from "./useCalculator";
import { evaluateExpression } from "./expressionParser";

export const useCalculatorOperations = () => {
  const calculator = useCalculator();

  const handleNumber = (number) => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    if (calculator.operation === "=" || calculator.showResultFormula) {
      calculator.setCurrentInput(number.toString());
      calculator.setDisplayValue(number.toString());
      calculator.setOperation(null);
      calculator.setPreviousValue(null);
      calculator.setFullFormula(number.toString());
      calculator.setShowResultFormula(false);
    } else {
      // Проверяем, не нужно ли сначала закрыть скобку функции
      let newValue = calculator.currentInput;

      // Если последний символ - открывающая скобка функции, добавляем число внутрь
      if (newValue.match(/[a-zA-Z]+\($/)) {
        newValue += number.toString();
      } else {
        newValue += number.toString();
      }

      calculator.setCurrentInput(newValue);

      if (calculator.operation === "exp") {
        calculator.setDisplayValue(
          `${calculator.previousValue}.e + ${newValue}`
        );
      } else {
        calculator.setDisplayValue(newValue);
      }
    }
  };

  const handleFunctionButton = (funcName) => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    if (calculator.showResultFormula) {
      calculator.setCurrentInput(`${funcName}(${calculator.displayValue})`);
      calculator.setDisplayValue(`${funcName}(${calculator.displayValue})`);
      calculator.setShowResultFormula(false);
    } else {
      const newValue = `${funcName}(${calculator.currentInput || ""})`;
      calculator.setCurrentInput(newValue);
      calculator.setDisplayValue(newValue);
    }
  };

  const handleOperation = (op) => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    if (calculator.showResultFormula) {
      calculator.setShowResultFormula(false);
    }

    // Для выражений с функциями или скобками просто добавляем оператор
    if (
      calculator.currentInput.includes("(") ||
      calculator.currentInput.match(/[a-zA-Z]/) || // содержит буквы (функции)
      isNaN(parseFloat(calculator.currentInput))
    ) {
      const newExpression = calculator.currentInput + op;
      calculator.setCurrentInput(newExpression);
      calculator.setDisplayValue(newExpression);
      return;
    }

    // Старая логика для простых чисел
    const current = parseFloat(calculator.currentInput || "0");

    if (calculator.previousValue === null) {
      calculator.setPreviousValue(current);
      calculator.setCurrentInput("");
      calculator.setOperation(op);
    } else if (calculator.operation) {
      const result = calculator.calculate(
        calculator.previousValue,
        current,
        calculator.operation
      );
      if (result === "Error") {
        calculator.setDisplayValue("Error");
        calculator.setFullFormula("Error: Invalid operation");
        return;
      }
      calculator.setPreviousValue(result);
      calculator.setCurrentInput("");
      calculator.setOperation(op);
      calculator.setDisplayValue(result.toString());
    }
  };

  const handleFunctionWithBrackets = (funcName, displayName = null) => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    if (calculator.showResultFormula) {
      // Если показывается результат, начинаем новое выражение
      const newExpression = `${funcName}(${calculator.displayValue})`;
      calculator.setCurrentInput(newExpression);
      calculator.setDisplayValue(
        displayName
          ? `${displayName}(${calculator.displayValue})`
          : newExpression
      );
      calculator.setShowResultFormula(false);
    } else {
      // Вставляем в текущее выражение
      let newExpression = calculator.currentInput;

      if (newExpression === "" || /[+\-*/(^]$/.test(newExpression)) {
        // После оператора или скобки
        newExpression += `${funcName}(`;
      } else if (/[\d.)]$/.test(newExpression)) {
        // После числа или закрывающей скобки - добавляем умножение
        newExpression += `*${funcName}(`;
      } else {
        newExpression += `${funcName}(`;
      }

      calculator.setCurrentInput(newExpression);
      calculator.setDisplayValue(
        displayName
          ? newExpression.replace(funcName, displayName)
          : newExpression
      );
    }
  };

  const handleYRootWithBrackets = () => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    if (calculator.showResultFormula) {
      calculator.setCurrentInput(`^(1/${calculator.displayValue})`);
      calculator.setDisplayValue(`√[${calculator.displayValue}]`);
      calculator.setShowResultFormula(false);
    } else {
      let newExpression = calculator.currentInput;

      if (newExpression === "" || /[+\-*/(^]$/.test(newExpression)) {
        newExpression += `^(1/`;
      } else if (/[\d.)]$/.test(newExpression)) {
        newExpression += `^(1/`;
      } else {
        newExpression += `^(1/`;
      }

      calculator.setCurrentInput(newExpression);
      calculator.setDisplayValue(newExpression.replace("^(1/", "√["));
    }
  };

  const handleLogBaseYWithBrackets = () => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    if (calculator.showResultFormula) {
      calculator.setCurrentInput(`log(${calculator.displayValue})/log(`);
      calculator.setDisplayValue(`log_[ ](${calculator.displayValue})`);
      calculator.setShowResultFormula(false);
    } else {
      let newExpression = calculator.currentInput;

      if (newExpression === "" || /[+\-*/(^]$/.test(newExpression)) {
        newExpression += `log(/log(`;
      } else if (/[\d.)]$/.test(newExpression)) {
        newExpression += `*log(/log(`;
      } else {
        newExpression += `log(/log(`;
      }

      calculator.setCurrentInput(newExpression);
      calculator.setDisplayValue(
        newExpression.replace("log(/log(", "log_[ ](")
      );
    }
  };

  const handleSquareWithBrackets = () => {
    handleFunctionWithBrackets("^2", "²");
  };

  const handleSquareRootWithBrackets = () => {
    handleFunctionWithBrackets("sqrt", "√");
  };

  const handleCubeWithBrackets = () => {
    handleFunctionWithBrackets("^3", "³");
  };

  const handleCubeRootWithBrackets = () => {
    handleFunctionWithBrackets("cbrt", "³√");
  };

  const handlePowerWithBrackets = () => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    if (calculator.showResultFormula) {
      calculator.setCurrentInput(`^(${calculator.displayValue})`);
      calculator.setDisplayValue(`^(${calculator.displayValue})`);
      calculator.setShowResultFormula(false);
    } else {
      let newExpression = calculator.currentInput;

      if (newExpression === "" || /[+\-*/(^]$/.test(newExpression)) {
        newExpression += `^(`;
      } else if (/[\d.)]$/.test(newExpression)) {
        newExpression += `^(`;
      } else {
        newExpression += `^(`;
      }

      calculator.setCurrentInput(newExpression);
      calculator.setDisplayValue(newExpression);
    }
  };

  const handleLogWithBrackets = () => {
    handleFunctionWithBrackets("log");
  };

  const handleLnWithBrackets = () => {
    handleFunctionWithBrackets("ln");
  };

  const handleExpWithBrackets = () => {
    handleFunctionWithBrackets("exp");
  };

  const handleAbsWithBrackets = () => {
    handleFunctionWithBrackets("abs", "|x|");
  };

  const handleEquals = () => {
    // Если есть сложное выражение (функции, скобки, операторы), используем парсер
    if (
      calculator.currentInput.includes("(") ||
      calculator.currentInput.match(/[a-zA-Z]/) || // содержит функции
      (calculator.currentInput.match(/[+\-*/^]/g) || []).length >= 2
    ) {
      handleExpressionEvaluation();
      return;
    }

    // Старая логика для простых операций
    if (
      calculator.displayValue === "Error" ||
      !calculator.operation ||
      calculator.previousValue === null
    )
      return;

    const current = parseFloat(calculator.currentInput || "0");
    const result = calculator.calculate(
      calculator.previousValue,
      current,
      calculator.operation
    );

    if (result === "Error") {
      calculator.setDisplayValue("Error");
      calculator.setFullFormula("Error: Invalid operation");
      return;
    }

    calculator.setDisplayValue(result.toString());
    calculator.setCurrentInput(result.toString());

    let finalFormula;
    if (calculator.operation === "exp") {
      finalFormula = `${calculator.previousValue}.e + ${current} = ${result}`;
    } else if (calculator.operation === "cube") {
      finalFormula = `${calculator.previousValue}³ = ${result}`;
    } else if (calculator.operation === "cubeRoot") {
      finalFormula = `³√${calculator.previousValue} = ${result}`;
    } else if (calculator.operation === "yRoot") {
      finalFormula = `${current}√${calculator.previousValue} = ${result}`;
    } else if (calculator.operation === "2power") {
      finalFormula = `2^${calculator.previousValue} = ${result}`;
    } else if (calculator.operation === "logBaseY") {
      finalFormula = `log${current}(${calculator.previousValue}) = ${result}`;
    } else if (calculator.operation === "ePower") {
      finalFormula = `e^${calculator.previousValue} = ${result}`;
    } else {
      finalFormula = `${calculator.previousValue} ${calculator.operation} ${current} = ${result}`;
    }

    calculator.setFullFormula(finalFormula);
    calculator.addToHistory(finalFormula.split(" = ")[0], result);
    calculator.setPreviousValue(null);
    calculator.setOperation("=");
    calculator.setShowResultFormula(true);
  };

  const handleAutoCloseParentheses = () => {
    if (calculator.currentInput.includes("(")) {
      const openCount = (calculator.currentInput.match(/\(/g) || []).length;
      const closeCount = (calculator.currentInput.match(/\)/g) || []).length;

      if (openCount > closeCount) {
        const missingCount = openCount - closeCount;
        const closedExpression =
          calculator.currentInput + ")".repeat(missingCount);

        calculator.setCurrentInput(closedExpression);
        calculator.setDisplayValue(closedExpression);
      }
    }
  };

  const handleDelete = () => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    if (calculator.showResultFormula) {
      calculator.clearAll();
      return;
    }

    if (calculator.operation === "exp" && calculator.currentInput !== "") {
      if (calculator.currentInput.length > 1) {
        const newValue = calculator.currentInput.slice(0, -1);
        calculator.setCurrentInput(newValue);
        calculator.setDisplayValue(
          `${calculator.previousValue}.e + ${newValue}`
        );
      } else {
        calculator.setCurrentInput("");
        calculator.setDisplayValue(`${calculator.previousValue}.e + 0`);
      }
    } else if (calculator.currentInput.length > 1) {
      const newValue = calculator.currentInput.slice(0, -1);
      calculator.setCurrentInput(newValue);
      calculator.setDisplayValue(newValue);
    } else {
      calculator.setCurrentInput("");
      calculator.setDisplayValue("0");
    }
  };

  const handleDecimal = () => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    if (calculator.showResultFormula) {
      calculator.setCurrentInput("0.");
      calculator.setDisplayValue("0.");
      calculator.setShowResultFormula(false);
      return;
    }

    if (!calculator.currentInput.includes(".")) {
      const newValue = calculator.currentInput
        ? calculator.currentInput + "."
        : "0.";
      calculator.setCurrentInput(newValue);

      if (calculator.operation === "exp") {
        calculator.setDisplayValue(
          `${calculator.previousValue}.e + ${newValue}`
        );
      } else {
        calculator.setDisplayValue(newValue);
      }
    }
  };

  const handleToggleSign = () => {
    if (calculator.displayValue === "Error" || calculator.currentInput === "")
      return;

    if (calculator.showResultFormula) {
      const newValue = (-parseFloat(calculator.displayValue)).toString();
      calculator.setCurrentInput(newValue);
      calculator.setDisplayValue(newValue);
      calculator.setFullFormula(newValue);
      calculator.setShowResultFormula(false);
      return;
    }

    const newValue = (-parseFloat(calculator.currentInput)).toString();
    calculator.setCurrentInput(newValue);

    if (calculator.operation === "exp") {
      calculator.setDisplayValue(`${calculator.previousValue}.e + ${newValue}`);
    } else {
      calculator.setDisplayValue(newValue);
    }
  };

  const handlePercentage = () => {
    if (
      calculator.displayValue === "Error" ||
      (calculator.currentInput === "" && !calculator.showResultFormula)
    )
      return;

    try {
      const value = calculator.showResultFormula
        ? parseFloat(calculator.displayValue)
        : parseFloat(calculator.currentInput || "0");

      const percentage = value / 100;

      if (calculator.showResultFormula) {
        // Простое преобразование в процент
        calculator.setCurrentInput(percentage.toString());
        calculator.setDisplayValue(percentage.toString());
        calculator.setFullFormula(`${value}% = ${percentage}`);
        calculator.addToHistory(`${value}%`, percentage);
        calculator.setShowResultFormula(true);
      } else if (
        calculator.previousValue !== null &&
        calculator.operation !== null
      ) {
        // Процент от предыдущего значения (как в стандартных калькуляторах)
        const percentageValue = (calculator.previousValue * value) / 100;
        calculator.setCurrentInput(percentageValue.toString());
        calculator.setDisplayValue(percentageValue.toString());

        let operationSymbol;
        switch (calculator.operation) {
          case "+":
            operationSymbol = "+";
            break;
          case "-":
            operationSymbol = "-";
            break;
          case "*":
            operationSymbol = "×";
            break;
          case "/":
            operationSymbol = "÷";
            break;
          default:
            operationSymbol = calculator.operation;
        }

        calculator.setFullFormula(
          `${calculator.previousValue} ${operationSymbol} ${value}% = ${percentageValue}`
        );
        calculator.addToHistory(
          `${calculator.previousValue} ${operationSymbol} ${value}%`,
          percentageValue
        );
        calculator.setShowResultFormula(true);
      } else {
        // Простое преобразование в процент
        calculator.setCurrentInput(percentage.toString());
        calculator.setDisplayValue(percentage.toString());
        calculator.setFullFormula(`${value}% = ${percentage}`);
        calculator.addToHistory(`${value}%`, percentage);
        calculator.setShowResultFormula(true);
      }
    } catch (error) {
      calculator.setDisplayValue("Error");
      calculator.setFullFormula("Error: Invalid percentage calculation");
    }
  };

  const handleSquare = () => {
    if (calculator.isSecondFunction) {
      handleCube();
    } else {
      if (
        calculator.displayValue === "Error" ||
        (calculator.currentInput === "" && !calculator.showResultFormula)
      )
        return;

      const value = calculator.showResultFormula
        ? parseFloat(calculator.displayValue)
        : parseFloat(calculator.currentInput);
      const squared = Math.pow(value, 2);

      calculator.setCurrentInput(squared.toString());
      calculator.setDisplayValue(squared.toString());

      const formulaText = `${value}² = ${squared}`;
      calculator.setFullFormula(formulaText);
      calculator.addToHistory(formulaText, squared);
      calculator.setShowResultFormula(true);
    }
  };

  const handleCube = () => {
    if (
      calculator.displayValue === "Error" ||
      (calculator.currentInput === "" && !calculator.showResultFormula)
    )
      return;

    const value = calculator.showResultFormula
      ? parseFloat(calculator.displayValue)
      : parseFloat(calculator.currentInput);
    const cubed = Math.pow(value, 3);

    calculator.setCurrentInput(cubed.toString());
    calculator.setDisplayValue(cubed.toString());

    const formulaText = `${value}³ = ${cubed}`;
    calculator.setFullFormula(formulaText);
    calculator.addToHistory(formulaText, cubed);
    calculator.setShowResultFormula(true);
  };

  const handlePower = () => {
    if (calculator.isSecondFunction) {
      handleYRoot();
    } else {
      if (calculator.displayValue === "Error") {
        calculator.clearAll();
        return;
      }

      if (calculator.showResultFormula) {
        calculator.setPreviousValue(parseFloat(calculator.displayValue));
        calculator.setCurrentInput("");
        calculator.setOperation("^");
        calculator.setShowResultFormula(false);
      } else if (calculator.previousValue === null) {
        calculator.setPreviousValue(parseFloat(calculator.currentInput));
        calculator.setCurrentInput("");
        calculator.setOperation("^");
      }
    }
  };

  const handleYRoot = () => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    if (calculator.showResultFormula) {
      calculator.setPreviousValue(parseFloat(calculator.displayValue));
      calculator.setCurrentInput("");
      calculator.setOperation("yRoot");
      calculator.setShowResultFormula(false);
    } else if (calculator.previousValue === null) {
      calculator.setPreviousValue(parseFloat(calculator.currentInput));
      calculator.setCurrentInput("");
      calculator.setOperation("yRoot");
    }
  };

  const handleSquareRoot = () => {
    if (calculator.isSecondFunction) {
      handleCubeRoot();
    } else {
      if (
        calculator.displayValue === "Error" ||
        (calculator.currentInput === "" && !calculator.showResultFormula)
      )
        return;

      const value = calculator.showResultFormula
        ? parseFloat(calculator.displayValue)
        : parseFloat(calculator.currentInput);
      if (value < 0) {
        calculator.setDisplayValue("Error");
        calculator.setFullFormula("Error: Negative square root");
        return;
      }

      const sqrt = Math.sqrt(value);
      calculator.setCurrentInput(sqrt.toString());
      calculator.setDisplayValue(sqrt.toString());

      const formulaText = `√${value} = ${sqrt}`;
      calculator.setFullFormula(formulaText);
      calculator.addToHistory(formulaText, sqrt);
      calculator.setShowResultFormula(true);
    }
  };

  const handleCubeRoot = () => {
    if (
      calculator.displayValue === "Error" ||
      (calculator.currentInput === "" && !calculator.showResultFormula)
    )
      return;

    const value = calculator.showResultFormula
      ? parseFloat(calculator.displayValue)
      : parseFloat(calculator.currentInput);
    const cubeRoot = Math.cbrt(value);

    calculator.setCurrentInput(cubeRoot.toString());
    calculator.setDisplayValue(cubeRoot.toString());

    const formulaText = `³√${value} = ${cubeRoot}`;
    calculator.setFullFormula(formulaText);
    calculator.addToHistory(formulaText, cubeRoot);
    calculator.setShowResultFormula(true);
  };

  const handleLogBaseY = () => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    if (calculator.showResultFormula) {
      calculator.setPreviousValue(parseFloat(calculator.displayValue));
      calculator.setCurrentInput("");
      calculator.setOperation("logBaseY");
      calculator.setShowResultFormula(false);
    } else if (calculator.previousValue === null) {
      calculator.setPreviousValue(parseFloat(calculator.currentInput));
      calculator.setCurrentInput("");
      calculator.setOperation("logBaseY");
    }
  };

  const handleEPower = () => {
    if (
      calculator.displayValue === "Error" ||
      (calculator.currentInput === "" && !calculator.showResultFormula)
    )
      return;

    const value = calculator.showResultFormula
      ? parseFloat(calculator.displayValue)
      : parseFloat(calculator.currentInput);
    const ePower = Math.exp(value);

    calculator.setCurrentInput(ePower.toString());
    calculator.setDisplayValue(ePower.toString());

    const formulaText = `e^${value} = ${ePower}`;
    calculator.setFullFormula(formulaText);
    calculator.addToHistory(formulaText, ePower);
    calculator.setShowResultFormula(true);
  };

  const handlePi = () => {
    if (calculator.displayValue === "Error") calculator.clearAll();

    calculator.setCurrentInput(Math.PI.toString());
    calculator.setDisplayValue(Math.PI.toString());
    calculator.setFullFormula("π");
    calculator.setShowResultFormula(false);
  };

  const handleE = () => {
    if (calculator.displayValue === "Error") calculator.clearAll();

    calculator.setCurrentInput(Math.E.toString());
    calculator.setDisplayValue(Math.E.toString());
    calculator.setFullFormula("e");
    calculator.setShowResultFormula(false);
  };

  const handleFactorial = () => {
    if (
      calculator.displayValue === "Error" ||
      (calculator.currentInput === "" && !calculator.showResultFormula)
    )
      return;

    const value = calculator.showResultFormula
      ? parseFloat(calculator.displayValue)
      : parseFloat(calculator.currentInput);
    const n = parseInt(value);

    if (n < 0 || !Number.isInteger(n) || n > 170) {
      calculator.setDisplayValue("Error");
      calculator.setFullFormula("Error: Invalid factorial input");
      return;
    }

    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }

    calculator.setCurrentInput(result.toString());
    calculator.setDisplayValue(result.toString());

    const formulaText = `${n}! = ${result}`;
    calculator.setFullFormula(formulaText);
    calculator.addToHistory(formulaText, result);
    calculator.setShowResultFormula(true);
  };

  const handleAbsolute = () => {
    if (
      calculator.displayValue === "Error" ||
      (calculator.currentInput === "" && !calculator.showResultFormula)
    )
      return;

    const value = calculator.showResultFormula
      ? parseFloat(calculator.displayValue)
      : parseFloat(calculator.currentInput);
    const abs = Math.abs(value);

    calculator.setCurrentInput(abs.toString());
    calculator.setDisplayValue(abs.toString());

    const formulaText = `|${value}| = ${abs}`;
    calculator.setFullFormula(formulaText);
    calculator.addToHistory(formulaText, abs);
    calculator.setShowResultFormula(true);
  };

  const handleReciprocal = () => {
    if (
      calculator.displayValue === "Error" ||
      (calculator.currentInput === "" && !calculator.showResultFormula)
    )
      return;

    const value = calculator.showResultFormula
      ? parseFloat(calculator.displayValue)
      : parseFloat(calculator.currentInput);
    if (value === 0) {
      calculator.setDisplayValue("Error");
      calculator.setFullFormula("Error: Division by zero");
      return;
    }

    const reciprocal = 1 / value;
    calculator.setCurrentInput(reciprocal.toString());
    calculator.setDisplayValue(reciprocal.toString());

    const formulaText = `1/${value} = ${reciprocal}`;
    calculator.setFullFormula(formulaText);
    calculator.addToHistory(formulaText, reciprocal);
    calculator.setShowResultFormula(true);
  };

  const handleModulo = () => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    if (calculator.showResultFormula) {
      calculator.setPreviousValue(parseFloat(calculator.displayValue));
      calculator.setCurrentInput("");
      calculator.setOperation("%");
      calculator.setShowResultFormula(false);
    } else if (calculator.previousValue === null) {
      calculator.setPreviousValue(parseFloat(calculator.currentInput));
      calculator.setCurrentInput("");
      calculator.setOperation("%");
    }
  };

  const handleParenthesis = (paren) => {
    if (calculator.displayValue === "Error") calculator.clearAll();

    if (calculator.showResultFormula) {
      calculator.setCurrentInput(paren);
      calculator.setDisplayValue(paren);
      calculator.setShowResultFormula(false);
    } else {
      const newValue = calculator.currentInput + paren;
      calculator.setCurrentInput(newValue);
      calculator.setDisplayValue(newValue);
    }
  };

  const handleExpressionEvaluation = () => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    try {
      let expression = calculator.currentInput;

      // Если у нас есть предыдущее значение и операция, но текущий ввод пустой
      if (
        calculator.previousValue !== null &&
        calculator.operation !== null &&
        calculator.currentInput === ""
      ) {
        expression = calculator.previousValue.toString();
      }

      // Автозакрытие скобок
      const openBrackets = (expression.match(/\(/g) || []).length;
      const closeBrackets = (expression.match(/\)/g) || []).length;
      if (openBrackets > closeBrackets) {
        expression += ")".repeat(openBrackets - closeBrackets);
      }

      const result = evaluateExpression(expression);

      calculator.setDisplayValue(result.toString());
      calculator.setCurrentInput(result.toString());
      calculator.setFullFormula(`${expression} = ${result}`);
      calculator.addToHistory(expression, result);
      calculator.setShowResultFormula(true);

      // Сбрасываем состояние операции
      calculator.setPreviousValue(null);
      calculator.setOperation(null);
    } catch (error) {
      calculator.setDisplayValue("Error");
      calculator.setFullFormula(`Error: ${error.message}`);
    }

    let expression = calculator.currentInput;
    const functionOpenBrackets = (expression.match(/[a-zA-Z]+\(/g) || [])
      .length;
    const allOpenBrackets = (expression.match(/\(/g) || []).length;
    const allCloseBrackets = (expression.match(/\)/g) || []).length;

    if (functionOpenBrackets > 0 || allOpenBrackets > allCloseBrackets) {
      const missingBrackets = allOpenBrackets - allCloseBrackets;
      expression += ")".repeat(missingBrackets);
    }
  };

  const handleTenPower = () => {
    if (calculator.isSecondFunction) {
      handle2Power();
    } else {
      if (
        calculator.displayValue === "Error" ||
        (calculator.currentInput === "" && !calculator.showResultFormula)
      )
        return;

      const value = calculator.showResultFormula
        ? parseFloat(calculator.displayValue)
        : parseFloat(calculator.currentInput);
      const tenPower = Math.pow(10, value);

      calculator.setCurrentInput(tenPower.toString());
      calculator.setDisplayValue(tenPower.toString());

      const formulaText = `10^${value} = ${tenPower}`;
      calculator.setFullFormula(formulaText);
      calculator.addToHistory(formulaText, tenPower);
      calculator.setShowResultFormula(true);
    }
  };

  const handle2Power = () => {
    if (
      calculator.displayValue === "Error" ||
      (calculator.currentInput === "" && !calculator.showResultFormula)
    )
      return;

    const value = calculator.showResultFormula
      ? parseFloat(calculator.displayValue)
      : parseFloat(calculator.currentInput);
    const twoPower = Math.pow(2, value);

    calculator.setCurrentInput(twoPower.toString());
    calculator.setDisplayValue(twoPower.toString());

    const formulaText = `2^${value} = ${twoPower}`;
    calculator.setFullFormula(formulaText);
    calculator.addToHistory(formulaText, twoPower);
    calculator.setShowResultFormula(true);
  };

  const handleTrigonometricFunction = (
    func,
    isInverse = false,
    isHyperbolic = false
  ) => {
    if (calculator.displayValue === "Error") {
      calculator.clearAll();
      return;
    }

    const fullFuncName = isHyperbolic
      ? isInverse
        ? `a${func}h`
        : `${func}h`
      : isInverse
      ? `a${func}`
      : func;

    let newExpression;

    if (calculator.showResultFormula) {
      // Новое выражение от результата
      newExpression = `${fullFuncName}(${calculator.displayValue})`;
    } else {
      // Вставляем в текущее выражение
      const currentInput = calculator.currentInput;

      // Проверяем, можно ли вставить функцию прямо сейчас
      if (
        currentInput === "" ||
        /[+\-*/(^]$/.test(currentInput) || // заканчивается на оператор или открывающую скобку
        currentInput.endsWith(" ")
      ) {
        newExpression = currentInput + `${fullFuncName}(`;
      } else if (/[\d.)]$/.test(currentInput)) {
        // заканчивается на число или закрывающую скобку
        newExpression = currentInput + `*${fullFuncName}(`;
      } else {
        newExpression = currentInput + `${fullFuncName}(`;
      }
    }

    calculator.setCurrentInput(newExpression);
    calculator.setDisplayValue(newExpression);
    calculator.setShowResultFormula(false);
    calculator.setShowTrigonometryPopup(false);
  };

  const handleRandom = () => {
    const randomValue = Math.random();
    const roundedRandom = parseFloat(randomValue.toFixed(10));

    calculator.setCurrentInput(roundedRandom.toString());
    calculator.setDisplayValue(roundedRandom.toString());
    calculator.setFullFormula(`rand() = ${roundedRandom}`);
    calculator.addToHistory("rand()", roundedRandom);
    calculator.setShowResultFormula(true);
    calculator.setShowFunctionsPopup(false);
  };

  const handleDmsDeg = (convertToDms) => {
    if (
      calculator.displayValue === "Error" ||
      (calculator.currentInput === "" && !calculator.showResultFormula)
    )
      return;

    try {
      const value = calculator.showResultFormula
        ? parseFloat(calculator.displayValue)
        : parseFloat(calculator.currentInput);

      if (convertToDms) {
        // Конвертация градусов в DMS (Degrees, Minutes, Seconds)
        const degrees = Math.trunc(value);
        const minutesDecimal = Math.abs(value - degrees) * 60;
        const minutes = Math.trunc(minutesDecimal);
        const seconds = (minutesDecimal - minutes) * 60;

        const dmsValue = degrees + minutes / 100 + seconds / 10000;

        calculator.setCurrentInput(dmsValue.toString());
        calculator.setDisplayValue(dmsValue.toString());
        calculator.setFullFormula(
          `${value}° → ${degrees}°${minutes}'${seconds.toFixed(
            2
          )}" = ${dmsValue}`
        );
        calculator.addToHistory(`${value}° → DMS`, dmsValue);
      } else {
        // Конвертация DMS в градусы
        const strValue = value.toString();
        const dotIndex = strValue.indexOf(".");

        if (dotIndex === -1) {
          // Если нет десятичной части, это просто градусы
          calculator.setCurrentInput(value.toString());
          calculator.setDisplayValue(value.toString());
          calculator.setFullFormula(`${value} → ${value}°`);
          calculator.addToHistory(`${value} → °`, value);
        } else {
          const degrees = parseFloat(strValue.substring(0, dotIndex));
          const dmsPart = strValue.substring(dotIndex + 1).padEnd(4, "0");
          const minutes = parseFloat(dmsPart.substring(0, 2)) || 0;
          const seconds = parseFloat(dmsPart.substring(2, 4)) || 0;

          const decimalDegrees = degrees + minutes / 60 + seconds / 3600;
          const roundedResult = parseFloat(decimalDegrees.toFixed(10));

          calculator.setCurrentInput(roundedResult.toString());
          calculator.setDisplayValue(roundedResult.toString());
          calculator.setFullFormula(`${value} → ${roundedResult}°`);
          calculator.addToHistory(`${value} → °`, roundedResult);
        }
      }

      calculator.setShowResultFormula(true);
      calculator.setShowFunctionsPopup(false);
    } catch (error) {
      calculator.setDisplayValue("Error");
      calculator.setFullFormula("Error: Invalid DMS conversion");
    }
  };

  const handleFloor = () => {
    if (
      calculator.displayValue === "Error" ||
      (calculator.currentInput === "" && !calculator.showResultFormula)
    )
      return;

    const value = calculator.showResultFormula
      ? parseFloat(calculator.displayValue)
      : parseFloat(calculator.currentInput);
    const floorValue = Math.floor(value);

    calculator.setCurrentInput(floorValue.toString());
    calculator.setDisplayValue(floorValue.toString());
    calculator.setFullFormula(`floor(${value}) = ${floorValue}`);
    calculator.addToHistory(`floor(${value})`, floorValue);
    calculator.setShowResultFormula(true);
  };

  const handleCeil = () => {
    if (
      calculator.displayValue === "Error" ||
      (calculator.currentInput === "" && !calculator.showResultFormula)
    )
      return;

    const value = calculator.showResultFormula
      ? parseFloat(calculator.displayValue)
      : parseFloat(calculator.currentInput);
    const ceilValue = Math.ceil(value);

    calculator.setCurrentInput(ceilValue.toString());
    calculator.setDisplayValue(ceilValue.toString());
    calculator.setFullFormula(`ceil(${value}) = ${ceilValue}`);
    calculator.addToHistory(`ceil(${value})`, ceilValue);
    calculator.setShowResultFormula(true);
  };

  const handleSin = () => handleFunctionButton("sin");
  const handleCos = () => handleFunctionButton("cos");
  const handleTan = () => handleFunctionButton("tan");
  const handleSqrt = () => handleFunctionButton("sqrt");
  const handleLog = () => handleFunctionButton("log");
  const handleLn = () => handleFunctionButton("ln");
  const handleExp = () => handleFunctionButton("exp");
  const handleAbs = () => handleFunctionButton("abs");

  return {
    ...calculator,
    handleNumber,
    handleOperation,
    handleSquareWithBrackets,
    handleSquareRootWithBrackets,
    handleCubeWithBrackets,
    handleCubeRootWithBrackets,
    handlePowerWithBrackets,
    handleLogWithBrackets,
    handleLnWithBrackets,
    handleExpWithBrackets,
    handleAbsWithBrackets,
    handleYRootWithBrackets,
    handleLogBaseYWithBrackets,
    handleEquals,
    handleDelete,
    handleDecimal,
    handleToggleSign,
    handlePercentage,
    handleSquare,
    handleCube,
    handlePower,
    handleYRoot,
    handleSquareRoot,
    handleCubeRoot,
    handleLogBaseY,
    handleEPower,
    handlePi,
    handleE,
    handleFactorial,
    handleAbsolute,
    handleReciprocal,
    handleModulo,
    handleParenthesis,
    handleTenPower,
    handle2Power,
    handleTrigonometricFunction,
    handleCeil,
    handleFloor,
    handleRandom,
    handleDmsDeg,
    handleExpressionEvaluation,
    handleAutoCloseParentheses,
    handleSin,
    handleCos,
    handleTan,
    handleSqrt,
    handleLog,
    handleLn,
    handleExp,
    handleAbs,
    handleFunctionButton,
  };
};
