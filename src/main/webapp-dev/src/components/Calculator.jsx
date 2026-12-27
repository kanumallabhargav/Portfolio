import React, { useState } from 'react';
import './Calculator.css';

export default function Calculator() {
    const [display, setDisplay] = useState('0');
    const [prevValue, setPrevValue] = useState(null);
    const [operator, setOperator] = useState(null);
    const [waitingForOperand, setWaitingForOperand] = useState(false);

    const inputDigit = (digit) => {
        if (waitingForOperand) {
            setDisplay(String(digit));
            setWaitingForOperand(false);
        } else {
            setDisplay(display === '0' ? String(digit) : display + digit);
        }
    };

    const inputDecimal = () => {
        if (waitingForOperand) {
            setDisplay('0.');
            setWaitingForOperand(false);
            return;
        }
        if (!display.includes('.')) {
            setDisplay(display + '.');
        }
    };

    const clearAll = () => {
        setDisplay('0');
        setPrevValue(null);
        setOperator(null);
        setWaitingForOperand(false);
    };

    const toggleSign = () => {
        setDisplay(String(parseFloat(display) * -1));
    };

    const inputPercent = () => {
        const value = parseFloat(display);
        setDisplay(String(value / 100));
    };

    const calculate = (first, second, op) => {
        switch (op) {
            case '+': return first + second;
            case '-': return first - second;
            case '*': return first * second;
            case '/': return second === 0 ? 'Error' : first / second;
            default: return second;
        }
    };

    const performOperation = (nextOperator) => {
        const inputValue = parseFloat(display);

        if (prevValue === null) {
            setPrevValue(inputValue);
        } else if (operator) {
            const currentValue = prevValue || 0;
            const newValue = calculate(currentValue, inputValue, operator);

            setDisplay(String(newValue));
            setPrevValue(newValue === 'Error' ? null : newValue);
        }

        setWaitingForOperand(true);
        setOperator(nextOperator);
    };

    return (
        <div className="calculator opacity-90">
            <div className="calculator-display">{display}</div>
            <div className="calculator-keypad">
                <button className="key-func" onClick={clearAll}>AC</button>
                <button className="key-func" onClick={toggleSign}>+/-</button>
                <button className="key-func" onClick={inputPercent}>%</button>
                <button className="key-op" onClick={() => performOperation('/')}>÷</button>

                {[7, 8, 9].map((num) => (
                    <button key={num} onClick={() => inputDigit(num)}>{num}</button>
                ))}
                <button className="key-op" onClick={() => performOperation('*')}>×</button>

                {[4, 5, 6].map((num) => (
                    <button key={num} onClick={() => inputDigit(num)}>{num}</button>
                ))}
                <button className="key-op" onClick={() => performOperation('-')}>−</button>

                {[1, 2, 3].map((num) => (
                    <button key={num} onClick={() => inputDigit(num)}>{num}</button>
                ))}
                <button className="key-op" onClick={() => performOperation('+')}>+</button>

                <button className="key-zero" onClick={() => inputDigit(0)}>0</button>
                <button onClick={inputDecimal}>.</button>
                <button className="key-op" onClick={() => performOperation('=')}>=</button>
            </div>
        </div>
    );
}
