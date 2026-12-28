
import { useState } from "react";

export default function useCalculator() {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState([]);
  const [justCalculated, setJustCalculated] = useState(false);
  const OPERATORS = ["+", "-", "*", "/"];

  const handleClick = (input) => {

    if (justCalculated) {
      if (typeof input === "number") {
        setExpression([String(input)]);
        setDisplay(String(input));
        setJustCalculated(false);     
        return;
      }

      if (OPERATORS.includes(input)) {
        const lastResult = expression[0];
        setExpression([lastResult, input]);
        setDisplay(formatNumber(lastResult) + input);
        setJustCalculated(false);
        return;
      }
    }

    const lastNumber = expression.join("").split(/[+\-*/]/).pop();
    const lastCharacter = expression[expression.length - 1];

    // Decimal handling:
    if(input === "." && (expression.length === 0 || OPERATORS.includes(lastCharacter))) {
      setExpression((prev) => [...prev, "0."]);
      setDisplay((prev) => (prev === "0" ? "0." : prev + "0."));
      return;
    }

    if(input === "." && lastNumber.includes(".")) {
      return;
    }

    if(typeof input === "number" && lastNumber.includes(".")) {
      const decimalPart = lastNumber.split(".")[1] || "";
      if (decimalPart.length >= 10) {
        return;
      }
    }

    if(typeof input === "number" && input === 0 && lastNumber === "0") {
      return;
    }

    if(typeof input === "number" && lastNumber === "0" && input !== 0 && !lastNumber.includes(".")) {
      setExpression((prev) => {
        const newExp = [...prev];
        newExp[newExp.length - 1] = String(input);

        return newExp;
      });
      setDisplay((prev) => prev.slice(0, -1) + input);
      return;
    }

    if(OPERATORS.includes(input) && expression.length === 0) {
      setExpression(["0", input]);
      setDisplay("0" + input);
      return;
    }

    if(OPERATORS.includes(input) && OPERATORS.includes(lastCharacter)) {
      return;
    }

    if(["+", "×", "÷"].includes(input) && expression.length === 0) {
      return;
    }

    setExpression((prev) => {
      if(input === "." && prev.length === 0) {
        return ["0."];
      }
      return [...prev, String(input)];
    });

    setDisplay((prev) => {
      if(prev === "0" && input === ".") {
        return "0.";
      }

      if(prev === "0" && OPERATORS.includes(input)) {
        return "0" + input;
      }

      if(prev === "0") {
        return String(input);
      }

      return prev + input;
    });

  };

  const handleDelete = () => {
    setExpression((prev) => (
      prev.slice(0, -1))
    );

    // remove last character, or resets to "0"
    setDisplay((prev) => (
      prev.length <= 1 ? "0" : prev.slice(0, -1)
    ));

    setJustCalculated(false);  
  };

  const handleReset = () => {
    setExpression([]);              
    setDisplay("0");               
    setJustCalculated(false);      // track after pressing '='
  };

  // Convert expression array into tokens: [number, operator, number, ...]
  const parseExpression = (expr) => {
    const tokens = [];
    let num = "";

    for (let item of expr) {
      const strItem = String(item).replace(/,/g, "");
      if(!OPERATORS.includes(strItem)) {
        num += strItem;
      }
      else {
        tokens.push(Number(num));
        tokens.push(strItem);
        num = "";
      }
    }

    if(num) {
      tokens.push(Number(num));
    }
    
    return tokens;
  };

  const formatNumber = (value) => {

    if(value === "" || value === "-") {
      return value;
    }

    const [intPart, decPart] = value.split(".");
    const formattedInt = new Intl.NumberFormat("en-US").format(intPart);

    return decPart !== undefined ?
      `${formattedInt}.${decPart}` : formattedInt;
  };

  const handleResult = () => {
    if(!expression.length) {
      return;
    }

    // Ignore last one operator:
    let expressionToCalculate = [...expression];
    const lastChar = expressionToCalculate[expressionToCalculate.length - 1];
    if(OPERATORS.includes(lastChar)) {
      expressionToCalculate.pop();   
    }

    try {
      // modified expression
      const tokens = parseExpression(expressionToCalculate); 
      let result = tokens[0];

      // It evaluates left=>right:
      for (let i = 1; i < tokens.length; i += 2) {
        const operator = tokens[i];
        const nextNum = tokens[i + 1];

        switch (operator) {
          case "+": 
            result += nextNum; 
            break;
          case "-": 
          result -= nextNum; 
            break;
          case "*": 
            result *= nextNum; 
            break;
          case "/":
            if(nextNum === 0) {
              setDisplay("Cannot divide by zero");  
              setExpression([]);                  
              setJustCalculated(true);   // Stop calc, after invalid operation
              return;
            }

            result /= nextNum;
            break;
            default: 
            break;
        }
      };

      // Fixes floating point:
      result = Number(result.toFixed(10));
      setDisplay(formatNumber(String(result))); 
      setExpression([String(result)]);      
      setJustCalculated(true);
    }
    catch {
      setDisplay("Error");
      setExpression([]);
      setJustCalculated(true);
    }
  };

  return {
    display,
    handleClick,
    handleDelete,
    handleReset,
    handleResult
  };

}
