import { AST } from "../AST";
const mode = process.env.REACT_APP_CALC_MODE_AST === 'true';



const formatResult = (value) => {
    const num = Number(value);

    // Если не число или ошибка
    if (isNaN(num) || !isFinite(num)) {
        return value.toString();
    }

    // Для целых чисел без экспоненты
    if (Number.isInteger(num) && num.toString().length <= 15) {
        return num.toString();
    }

    // Для очень маленьких чисел (около 0)
    if (Math.abs(num) < 0.000001 && num !== 0) {
        return num.toExponential(6);
    }

    // Для очень больших чисел
    if (Math.abs(num) >= 1e15) {
        return num.toExponential(6);
    }

    // Для чисел с плавающей точкой - ограничиваем до 10 знаков
    if (!Number.isInteger(num) && num.toString().length > 15) {
        return num.toPrecision(10);
    }

    return num.toString();
};


const astOperationResult = ({ expression, setExpression, setDisplayValue }) => {
    if (expression.length <= 0) return;

    const ast = new AST(expression);
    const result = ast.calculate();
    const formattedResult = formatResult(result);

    setExpression([formattedResult]);
    setDisplayValue(formattedResult);
};


const simpleOperationResult = ({ operand1, operand2, operator, setOperand1, setOperand2, setOperator, setDisplayValue }) => {

    if (operand1 && operator && operand2) {

        let result;
        const num1 = parseFloat(operand1);
        const num2 = parseFloat(operand2);

        switch (operator) {
            case '+': result = num1 + num2; break;
            case '-': result = num1 - num2; break;
            case '×': result = num1 * num2; break;
            case '÷': result = num2 !== 0 ? num1 / num2 : 0; break;
            case '%': result = num1 % num2; break;
            default: result = operand1;
        }

        setOperand1(result.toString());
        setOperand2("");
        setOperator("");
        setDisplayValue(result.toString());
    }
}

export const operationResult = mode ? astOperationResult : simpleOperationResult


