const mode = process.env.REACT_APP_CALC_MODE_AST === 'true';


const simpleOperationPoint = ({
    operand1,
    operand2,
    operator,
    setOperand1,
    setOperand2,
    setDisplayValue
}) => {
    console.log({ operand1, operand2, operator })
    if (!operator) {
        setOperand1(prev => {
            if (prev.includes(".")) return prev;
            const newValue = prev === "" ? "0." : prev + ".";
            setDisplayValue(newValue);
            return newValue;
        });
    } else {
        // Для второго операнда
        setOperand2(prev => {
            if (prev.includes(".")) return prev;
            const newValue = prev === "" ? "0." : prev + ".";

            // Используем функциональное обновление для operand1 и оператора
            setDisplayValue(prevDisplay => {
                // Здесь мы можем получить актуальные значения из состояния
                // Но лучше передать их через параметры функции
                return `${operand1}${operator}${newValue}`;
            });

            return newValue;
        });
    }
};

const astOperationPoint = ({
    setExpression,
    setDisplayValue
}) => {
    setExpression(prev => {
        const newTokens = [...prev];
        const lastToken = newTokens[newTokens.length - 1];

        if (lastToken && !isNaN(lastToken) && !lastToken.includes('.')) {
            newTokens[newTokens.length - 1] = lastToken + '.';
        } else if (!lastToken || isNaN(lastToken)) {
            newTokens.push('0.');
        }

        setDisplayValue(newTokens.join(''));
        return newTokens;
    });
};

export const operationPoint = mode ? astOperationPoint : simpleOperationPoint