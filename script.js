/* Kalkulator Sederhana - Vanilla JS
 * - Operasi: + − × ÷, desimal, %, ±, C/AC, =
 * - Chained operations
 * - Penanganan floating-point (pembulatan wajar)
 * - Dukungan keyboard
 * - No AI at runtime
 */
(() => {
  'use strict';

  // Elements
  const mainDisplay = document.getElementById('mainDisplay');
  const subDisplay  = document.getElementById('subDisplay');
  const keypad      = document.querySelector('.keypad');
  const clearKey    = document.getElementById('clearKey');
  const aboutBtn    = document.getElementById('aboutBtn');
  const aboutDialog = document.getElementById('aboutDialog');

  // Calculator State
  const state = {
    first: null,          // number | null
    operator: null,       // 'add' | 'subtract' | 'multiply' | 'divide' | null
    overwrite: true,      // when true, next digit replaces display
    lastKeyType: null     // 'digit' | 'operator' | 'equals' | 'action'
  };

  // Helpers
  const MAX_LEN = 16;

  function toNumberSafe(value) {
    const n = typeof value === 'number' ? value : parseFloat(value);
    return isFinite(n) ? n : 0;
  }

  function roundSmart(num, places = 12) {
    // reduce floating-point noise (e.g., 0.1 + 0.2)
    const p = Math.pow(10, places);
    return Math.round((num + Number.EPSILON) * p) / p;
  }

  function formatNumber(num) {
    if (!isFinite(num)) return 'Error';
    // Use toPrecision for very large/small numbers, then trim
    let s = String(num);
    if (Math.abs(num) >= 1e12 || (Math.abs(num) > 0 && Math.abs(num) < 1e-6)) {
      s = num.toExponential(8);
    } else {
      s = roundSmart(num, 12).toString();
    }
    // trim trailing zeros in decimals
    if (s.includes('.') && !s.includes('e')) {
      s = s.replace(/\.?0+$/, '');
    }
    // hard length guard for UI
    if (s.length > MAX_LEN + 4) {
      s = Number(num).toExponential(8);
    }
    return s;
  }

  function compute(a, b, op) {
    const x = toNumberSafe(a);
    const y = toNumberSafe(b);
    switch (op) {
      case 'add':      return roundSmart(x + y);
      case 'subtract': return roundSmart(x - y);
      case 'multiply': return roundSmart(x * y);
      case 'divide':   return y === 0 ? NaN : roundSmart(x / y);
      default:         return y;
    }
  }

  function operatorSymbol(op) {
    return ({ add: '+', subtract: '−', multiply: '×', divide: '÷' })[op] || '';
  }

  function setMainDisplay(value) {
    mainDisplay.textContent = value;
  }

  function setSubDisplay(text) {
    subDisplay.textContent = text;
  }

  function currentValue() {
    return mainDisplay.textContent;
  }

  function updateClearLabel() {
    // "C" when there is something to clear in the current entry,
    // otherwise "AC"
    const hasEntry = state.overwrite === false && currentValue() !== '0';
    clearKey.textContent = hasEntry ? 'C' : 'AC';
  }

  function inputDigit(d) {
    if (state.overwrite || currentValue() === '0') {
      setMainDisplay(d);
      state.overwrite = false;
    } else if (currentValue().length < MAX_LEN) {
      setMainDisplay(currentValue() + d);
    }
    state.lastKeyType = 'digit';
    updateClearLabel();
  }

  function inputDecimal() {
    if (state.overwrite) {
      setMainDisplay('0.');
      state.overwrite = false;
    } else if (!currentValue().includes('.')) {
      setMainDisplay(currentValue() + '.');
    }
    state.lastKeyType = 'digit';
    updateClearLabel();
  }

  function inputOperator(op) {
    const value = toNumberSafe(currentValue());
    if (state.operator && state.lastKeyType !== 'operator' && state.lastKeyType !== 'equals') {
      // chain: compute previous first
      const result = compute(state.first, value, state.operator);
      setMainDisplay(isNaN(result) ? 'Error' : formatNumber(result));
      state.first = isNaN(result) ? null : result;
    } else {
      state.first = value;
    }
    state.operator = op;
    state.overwrite = true;
    state.lastKeyType = 'operator';
    setSubDisplay(`${formatNumber(state.first)} ${operatorSymbol(op)}`);
    updateClearLabel();
  }

  function inputEquals() {
    if (!state.operator || state.first === null) {
      // nothing to do
      return;
    }
    const second = toNumberSafe(currentValue());
    const result = compute(state.first, second, state.operator);
    if (isNaN(result)) {
      setMainDisplay('Error');
      setSubDisplay('');
      resetAll(true);
      return;
    }
    setMainDisplay(formatNumber(result));
    setSubDisplay(`${formatNumber(state.first)} ${operatorSymbol(state.operator)} ${formatNumber(second)} =`);
    state.first = result;
    state.operator = null;
    state.overwrite = true;
    state.lastKeyType = 'equals';
    updateClearLabel();
  }

  function toggleSign() {
    if (currentValue() === '0') return;
    const v = -toNumberSafe(currentValue());
    setMainDisplay(formatNumber(v));
    state.lastKeyType = 'action';
    updateClearLabel();
  }

  function inputPercent() {
    let v = toNumberSafe(currentValue());
    if (state.operator && state.first !== null && state.lastKeyType !== 'operator') {
      // Common calculator behavior:
      // For +/−: percent of first operand, e.g., 200 + 10% => 200 + (200*0.1)
      // For ×/÷: simple divide by 100 on the current entry
      if (state.operator === 'add' || state.operator === 'subtract') {
        v = state.first * (v / 100);
      } else {
        v = v / 100;
      }
    } else {
      v = v / 100;
    }
    setMainDisplay(formatNumber(v));
    state.overwrite = true;
    state.lastKeyType = 'action';
    updateClearLabel();
  }

  function backspace() {
    if (state.overwrite) return;
    const s = currentValue();
    if (s.length <= 1 || (s.length === 2 && s.startsWith('-'))) {
      setMainDisplay('0');
      state.overwrite = true;
    } else {
      setMainDisplay(s.slice(0, -1));
    }
    updateClearLabel();
  }

  function clearEntryOnly() {
    setMainDisplay('0');
    state.overwrite = true;
    state.lastKeyType = 'action';
    updateClearLabel();
  }

  function resetAll(keepDisplay = false) {
    state.first = null;
    state.operator = null;
    state.overwrite = true;
    state.lastKeyType = null;
    setSubDisplay('');
    if (!keepDisplay) setMainDisplay('0');
    updateClearLabel();
  }

  // Event: Mouse / Touch
  keypad.addEventListener('click', (e) => {
    const btn = e.target.closest('.key');
    if (!btn) return;

    const digit = btn.dataset.digit;
    const action = btn.dataset.action;
    const op     = btn.dataset.operator;

    if (digit) return inputDigit(digit);
    if (action === 'decimal') return inputDecimal();
    if (action === 'equals') return inputEquals();
    if (action === 'sign') return toggleSign();
    if (action === 'percent') return inputPercent();
    if (action === 'clear') {
      if (clearKey.textContent === 'C') return clearEntryOnly();
      return resetAll();
    }
    if (op) return inputOperator(op);
  });

  // Keyboard support
  window.addEventListener('keydown', (e) => {
    const { key } = e;

    if (/^\d$/.test(key)) { inputDigit(key); return; }
    if (key === '.') { inputDecimal(); return; }

    if (key === '+' ) { inputOperator('add'); return; }
    if (key === '-' ) { inputOperator('subtract'); return; }
    if (key === '*' ) { inputOperator('multiply'); return; }
    if (key === '/' ) { inputOperator('divide'); return; }

    if (key === 'Enter' || key === '=') { e.preventDefault(); inputEquals(); return; }
    if (key === '%') { inputPercent(); return; }
    if (key === '_') { toggleSign(); return; } // optional shortcut

    if (key === 'Backspace') { backspace(); return; }
    if (key === 'Escape' || key === 'Delete') { resetAll(); return; }
  });

  // About modal
  aboutBtn.addEventListener('click', () => {
    if ('showModal' in aboutDialog) aboutDialog.showModal();
  });

  // Init
  resetAll();
})();

