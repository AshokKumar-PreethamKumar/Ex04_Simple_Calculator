# Ex04 Simple Calculator - React Project
## Date: 07-12-2026
## Name : Ashok Kumar Preetham Kumar
## Reg No : 212224040032

## AIM
To develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npm create vite@latest simple-calculator -- --template react</li>
  <li>cd simple-calculator</li>
  <li>npm install</li>
  <li>npm run dev</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.jsx and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), delete (DEL), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the minimalistic styling.

### STEP 6
Open src/App.jsx and render the Calculator component along with the footer.

### STEP 7
Start the development server:
  npm run dev

### STEP 8
Open the local URL in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Build the project for production using `npm run build`.

## PROGRAM

### `index.html`
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ex.04 Simple Calculator</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### `src/App.jsx`
```jsx
import Calculator from './Calculator.jsx';
import './Calculator.css';

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Simple Calculator</h1>
        <p>Ex.04 — React Project</p>
      </header>

      <main>
        <Calculator />
      </main>

      <footer className="app-footer">
        Ashok Kumar Preetham Kumar 212224040032
      </footer>
    </div>
  );
}
```

### `src/Calculator.jsx`
```jsx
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
```

### `src/Calculator.css`
```css
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: #f8fafc;
  color: #0f172a;
  min-height: 100vh;
}

.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 1rem 1.5rem;
}

.app-header {
  text-align: center;
  margin-bottom: 1.5rem;
}

.app-header h1 {
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.app-header p {
  font-size: 0.875rem;
  color: #64748b;
  margin-top: 0.25rem;
}

.calc-card {
  width: 100%;
  max-width: 320px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 1.25rem;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.05);
}

.calc-display {
  width: 100%;
  min-height: 64px;
  padding: 0.75rem 1rem;
  margin-bottom: 1rem;
  background: #f1f5f9;
  border-radius: 10px;
  text-align: right;
  font-size: 1.75rem;
  font-weight: 500;
  color: #0f172a;
  word-break: break-all;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.calc-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.625rem;
}

.calc-btn {
  height: 52px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background: #ffffff;
  color: #0f172a;
  font-size: 1.05rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.calc-btn:hover {
  background: #f8fafc;
  border-color: #cbd5e1;
}

.calc-btn:active {
  background: #e2e8f0;
}

.calc-btn--op {
  background: #f1f5f9;
  color: #1e293b;
}

.calc-btn--clear {
  background: #fef2f2;
  color: #b91c1c;
  border-color: #fecaca;
}

.calc-btn--clear:hover {
  background: #fee2e2;
}

.calc-btn--eq {
  grid-row: span 2;
  height: auto;
  background: #0f172a;
  color: #ffffff;
  border-color: #0f172a;
}

.calc-btn--eq:hover {
  background: #1e293b;
}

.calc-btn--zero {
  grid-column: span 2;
}

.app-footer {
  margin-top: 2rem;
  font-size: 0.85rem;
  color: #64748b;
  text-align: center;
}
```

## OUTPUT
A responsive, minimalistic Simple Calculator built with React that supports addition, subtraction, multiplication, division, decimal input, delete, and clear operations.

## RESULT
The program for developing a simple calculator in React.js is executed successfully.
