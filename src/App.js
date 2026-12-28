import { useState } from 'react';
import './App.css';

const formatNumber = (value) => {
  if (!Number.isFinite(value)) return 'Error';

  const rounded = Number.parseFloat(value.toPrecision(12));
  return String(rounded);
};

function App() {
  const [display, setDisplay] = useState('0');
  const [storedValue, setStoredValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+': return firstValue + secondValue;
      case '−': return firstValue - secondValue;
      case '×': return firstValue * secondValue;
      case '÷': return secondValue === 0 ? NaN : firstValue / secondValue;
      default: return secondValue;
    }
  };

  const inputDigit = (digit) => {
    if (display === 'Error' || waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
      return;
    }

    setDisplay(display === '0' ? digit : display + digit);
  };

  const inputDecimal = () => {
    if (waitingForOperand || display === 'Error') {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setStoredValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const toggleSign = () => {
    if (display === '0' || display === 'Error') return;
    setDisplay(display.startsWith('-') ? display.slice(1) : '-' + display);
  };

  const percentage = () => {
    if (display === 'Error') return;
    setDisplay(formatNumber(Number(display) / 100));
  };

  const chooseOperator = (nextOperator) => {
    const inputValue = Number(display);

    if (operator && storedValue !== null && !waitingForOperand) {
      const result = calculate(storedValue, inputValue, operator);
      const formattedResult = formatNumber(result);
      setDisplay(formattedResult);
      setStoredValue(formattedResult === 'Error' ? null : result);
    } else {
      setStoredValue(inputValue);
    }

    setOperator(nextOperator);
    setWaitingForOperand(true);
  };

  const equals = () => {
    if (!operator || storedValue === null) return;

    const result = calculate(storedValue, Number(display), operator);
    setDisplay(formatNumber(result));
    setStoredValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const buttons = [
    ['AC', '±', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '−'],
    ['1', '2', '3', '+'],
    ['0', '.', '='],
  ];

  const handleButton = (label) => {
    if (/^\d$/.test(label)) inputDigit(label);
    else if (label === '.') inputDecimal();
    else if (label === 'AC') clear();
    else if (label === '±') toggleSign();
    else if (label === '%') percentage();
    else if (['+', '−', '×', '÷'].includes(label)) chooseOperator(label);
    else if (label === '=') equals();
  };

  return (
    <main className="calculator-page">
      <section className="calculator" aria-label="Calculator">
        <header className="calculator__header">
          <div>
            <p className="eyebrow">Daily tool</p>
            <h1>Calculator</h1>
          </div>
          <span className="status-dot" title="Ready" />
        </header>

        <output className="display" aria-live="polite">
          <span className="display__expression">
            {storedValue !== null && operator ? `${formatNumber(storedValue)} ${operator}` : ''}
          </span>
          <span className="display__value">{display}</span>
        </output>

        <div className="keypad">
          {buttons.flat().map((label) => {
            const isOperator = ['÷', '×', '−', '+', '='].includes(label);
            const isUtility = ['AC', '±', '%'].includes(label);
            const isZero = label === '0';

            return (
              <button
                key={label}
                type="button"
                className={[
                  'key',
                  isOperator ? 'key--operator' : '',
                  isUtility ? 'key--utility' : '',
                  isZero ? 'key--zero' : '',
                ].join(' ').trim()}
                onClick={() => handleButton(label)}
                aria-label={label === 'AC' ? 'All clear' : label}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default App;
