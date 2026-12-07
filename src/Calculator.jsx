import { useState } from 'react';
import './Calculator.css';

const BUTTONS = [
  ['C', 'DEL', '/', '*'],
  ['7', '8', '9', '-'],
  ['4', '5', '6', '+'],
  ['1', '2', '3', '='],
  ['0', '.'],
];

const OPERATORS = new Set(['+', '-', '*', '/']);

function evaluateExpression(expr) {
  if (!expr) return '0';
  // Allow only digits, decimal points, and basic arithmetic operators
  if (!/^[0-9+\-*/.]+$/.test(expr)) return 'Error';
  try {
    const result = Function(`"use strict"; return (${expr})`)();
    if (!Number.isFinite(result)) return 'Error';
    return String(Number(result.toFixed(8)));
  } catch {
    return 'Error';
  }
}

export default function Calculator() {
  const [expression, setExpression] = useState('');

  const handlePress = (value) => {
    if (value === 'C') {
      setExpression('');
      return;
    }

    if (value === 'DEL') {
      setExpression((prev) => (prev === 'Error' ? '' : prev.slice(0, -1)));
      return;
    }

    if (value === '=') {
      setExpression((prev) => evaluateExpression(prev));
      return;
    }

    setExpression((prev) => {
      const base = prev === 'Error' ? '' : prev;
      const lastChar = base.slice(-1);

      if (OPERATORS.has(value)) {
        if (!base && value !== '-') return base;
        if (OPERATORS.has(lastChar)) {
          return base.slice(0, -1) + value;
        }
      }

      if (value === '.') {
        const parts = base.split(/[+\-*/]/);
        if (parts[parts.length - 1].includes('.')) return base;
      }

      return base + value;
    });
  };

  return (
    <div className="calc-card">
      <div className="calc-display" aria-label="Calculator display">
        {expression || '0'}
      </div>

      <div className="calc-grid">
        {BUTTONS.flat().map((btn) => {
          const isOperator = OPERATORS.has(btn);
          const isEquals = btn === '=';
          const isClear = btn === 'C' || btn === 'DEL';
          const isZero = btn === '0';

          const classes = [
            'calc-btn',
            isOperator ? 'calc-btn--op' : '',
            isEquals ? 'calc-btn--eq' : '',
            isClear ? 'calc-btn--clear' : '',
            isZero ? 'calc-btn--zero' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button
              key={btn}
              type="button"
              className={classes}
              onClick={() => handlePress(btn)}
            >
              {btn}
            </button>
          );
        })}
      </div>
    </div>
  );
}
