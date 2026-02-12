import React from 'react';
import './App.css';
import { buttonValues } from "./Date" // должны получать функции !


import * as utilsFunctions from './utils/index' // должна принимать состояние!

function ASTCalculate() {
    const [displayValue, setDisplayValue] = React.useState('0');
    // const [operand1, setOperand1] = React.useState('');
    // const [operand2, setOperand2] = React.useState('');
    // const [operator, setOperator] = React.useState('');
    const [expression, setExpression] = React.useState([]);


    const calculatorState = {
        displayValue,
        setDisplayValue,
        expression,
        setExpression
    };

    const button = buttonValues(utilsFunctions)



    const getButtonClassName = (btn) => {
        let className = 'button';

        if (btn.type === 'operation') {
            className += ' operation';
        } else if (btn.type === 'special') {
            className += ' special';
        } else if (btn.type === 'equals') {
            className += ' equals';
        }
        return className;
    };

    const changeInput = (btn) => {

        if (btn.action) {
            btn.action(calculatorState)
            return
        }


        if (!isNaN(btn.value)) {
            // Цифра
            setExpression(prev => {
                console.log(expression)

                const newExpr = [...prev]
                const lastElem = newExpr[newExpr.length - 1]

                if (lastElem && !isNaN(lastElem)) {
                    newExpr[newExpr.length - 1] = lastElem + btn.value
                } else {
                    newExpr.push(btn.value)
                }
                setDisplayValue(newExpr.join(''))
                return newExpr
            }

            )
        }


        else if (['+', '-', '×', '÷', '%'].includes(btn.value)) {
            console.log(expression)
            // Оператор
            setExpression(prev => {
                const newExpr = [...prev];
                const lastElem = newExpr[newExpr.length - 1];

                // Если последний токен - оператор, заменяем его
                if (lastElem && isNaN(lastElem) && lastElem !== '.') {
                    newExpr[newExpr.length - 1] = btn.value;
                } else {
                    newExpr.push(btn.value);
                }

                setDisplayValue(newExpr.join(''));
                return newExpr;
            });
        }

    }

    return (
        <div className="calculator-container">
            <div className="calculator">
                {/* Дисплей */}
                <div className="display">
                    <div className="display-value">{displayValue}</div>
                </div>

                {/* Кнопки */}
                <div className="buttons-container">
                    {button.map((btn) => (
                        <button
                            key={btn.id}
                            className={getButtonClassName(btn)}
                            onClick={() => changeInput(btn)}
                        >
                            {btn.value}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ASTCalculate;