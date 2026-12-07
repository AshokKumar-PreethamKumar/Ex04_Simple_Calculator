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
