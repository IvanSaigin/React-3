import React from 'react';
import './App.css';
import { buttonValues } from "./Date" // должны получать функции !


import * as utilsFunctions from './utils/index' // должна принимать состояние!

function SimpleCalculate() {
    const [displayValue, setDisplayValue] = React.useState('0');
    const [operand1, setOperand1] = React.useState('');
    const [operand2, setOperand2] = React.useState('');
    const [operator, setOperator] = React.useState('');
    // const [expression, setExpression] = React.useState([]);


    const calculatorState = {
        displayValue,
        operand1,
        operand2,
        operator,
        setDisplayValue,
        setOperand1,
        setOperand2,
        setOperator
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
            console.log(operand1 + operator + operand2)

            btn.action(calculatorState)
            return
        }


        if (!isNaN(btn.value)) {
            // Цифра
            if (!operator) {
                setOperand1(prev => prev === "" ? btn.value : prev + btn.value);
                setDisplayValue(prev => prev === "0" ? btn.value : prev + btn.value);
            } else {
                setOperand2(prev => prev === "" ? btn.value : prev + btn.value);
                setDisplayValue(`${operand1}${operator}${operand2 === "" ? btn.value : operand2 + btn.value}`);
            }
        }
        else if (btn.value === "=") {
            console.log(operand1 + operator + operand2)
            // Равно
            if (operand1 && operator && operand2) {
                const result = btn.action(calculatorState)
                setOperand1(result);
                setOperand2("");
                setOperator("");
                setDisplayValue(result);
            }
        }
        else if (["+", "-", "×", "÷", "%"].includes(btn.value)) {
            // Оператор
            if (!operand1) {
                // Если нет первого операнда, ставим 0
                setOperand1("0");
                setOperator(btn.value);
                setDisplayValue(`0${btn.value}`);
            }
            else if (!operator) {
                // Просто устанавливаем оператор
                setOperator(btn.value);
                setDisplayValue(`${operand1}${btn.value}`);
            }
            else if (operand2) {
                setOperand2(btn.value);
                setDisplayValue(prev => prev + operand2);
            }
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

export default SimpleCalculate;