const mode = process.env.REACT_APP_CALC_MODE_AST === 'true';


const simplePperationLaundry = (
    {
        operand1,
        operand2,
        operator,
        setOperand1,
        setOperand2,
        setOperator,
        setDisplayValue
    }) => {

    if (operand2) {
        const newValue = operand2.slice(0, -1);
        setOperand2(newValue);
        setDisplayValue(operand1 + operator + newValue);
        console.log({ operand1, operand2, operator })

        return;
    }


    if (operator) {
        setOperator('');
        setDisplayValue(operand1);
        console.log({ operand1, operand2, operator })

        return;
    }


    if (operand1) {
        const newValue = operand1.slice(0, -1);
        if (operand1 === "") {
            setOperand1("0");
            setDisplayValue("0");
        }
        setOperand1(newValue);
        setDisplayValue(newValue);
        console.log({ operand1, operand2, operator })

    }

}
const astOperationLaundry = (
    {
        setExpression,
        setDisplayValue
    }) => {
    setExpression(prev => {
        const newTokens = [...prev];
        const lastToken = newTokens[newTokens.length - 1];

        if (lastToken && lastToken.length > 1) {
            newTokens[newTokens.length - 1] = lastToken.slice(0, -1);
        } else {
            newTokens.pop();
        }

        setDisplayValue(newTokens.join('') || '0');
        return newTokens;
    });
}

export const operationLaundry = mode ? astOperationLaundry : simplePperationLaundry