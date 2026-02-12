const mode = process.env.REACT_APP_CALC_MODE_AST === 'true';


const SimpleOperationClear = (
    {
        setOperand1,
        setOperand2,
        setOperator,
        setDisplayValue
    }
) => {
    setOperand1("")
    setOperand2("")
    setOperator("")
    setDisplayValue("0")

}

const astOperationClear = ({ setExpression, setDisplayValue }) => {

    setExpression([]);
    setDisplayValue('0')
}

export const operationClear = mode ? astOperationClear : SimpleOperationClear