import { useState } from 'react'
import './App.css'

function App() {
  const [factInput, setFactInput] = useState('')
  const [fibInput, setFibInput] = useState('')
  const [primeInput, setPrimeInput] = useState('')

  // Factorial Logic
  const getFactorial = (val) => {
    if (val === '') return ''
    const n = parseInt(val)
    if (isNaN(n) || n < 0) return 'Please enter a valid positive integer'
    if (n > 170) return 'Number too large for display (Infinity)' // JavaScript standard number limitation

    let result = 1;
    if (n === 0 || n === 1) return 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result.toLocaleString();
  }

  // Fibonacci Logic
  const getFibonacci = (val) => {
    if (val === '') return ''
    const n = parseInt(val)
    if (isNaN(n) || n <= 0) return 'Please enter a positive count'
    if (n > 1000) return 'Limit set to 1000 terms for performance'

    if (n === 1) return '0'
    const series = [0, 1]
    for (let i = 2; i < n; i++) {
      const next = series[i - 1] + series[i - 2]
      // Check for Infinity/Safety
      if (!isFinite(next)) {
        series.push('Infinity')
        break;
      }
      series.push(next)
    }
    return series.join(', ')
  }

  // Prime Logic
  const getPrimeStatus = (val) => {
    if (val === '') return ''
    const n = parseInt(val)
    if (isNaN(n)) return 'Please enter a valid number'

    if (n <= 1) return 'Not eligible (Neither Prime nor Composite)'
    if (n === 2) return 'Prime Number'
    if (n === 3) return 'Prime Number'

    if (n % 2 === 0) return 'Not a Prime Number (Divisible by 2)'
    if (n % 3 === 0) return 'Not a Prime Number (Divisible by 3)'

    for (let i = 5; i * i <= n; i += 6) {
      if (n % i === 0) return `Not a Prime Number (Divisible by ${i})`
      if (n % (i + 2) === 0) return `Not a Prime Number (Divisible by ${i + 2})`
    }

    return 'Prime Number'
  }

  const handleClear = () => {
    setFactInput('')
    setFibInput('')
    setPrimeInput('')
  }

  const factResult = getFactorial(factInput)
  const fibResult = getFibonacci(fibInput)
  const primeResult = getPrimeStatus(primeInput)

  return (
    <div className="container">


      {/* Factorial Section */}
      <div className="card">
        <h2 className="card-title">Factorial Calculator</h2>
        <div className="input-group">
          <input
            type="number"
            className="input-field"
            placeholder="Enter a number (e.g., 5)"
            value={factInput}
            onChange={(e) => setFactInput(e.target.value)}
          />
          <div className={`output-area ${factResult !== '' ? 'has-value' : ''}`}>
            {factResult !== '' ? factResult : 'Result will appear here...'}
          </div>
        </div>
      </div>

      {/* Fibonacci Section */}
      <div className="card">
        <h2 className="card-title">Fibonacci Series</h2>
        <div className="input-group">
          <input
            type="number"
            className="input-field"
            placeholder="Enter number of terms (e.g., 10)"
            value={fibInput}
            onChange={(e) => setFibInput(e.target.value)}
          />
          <div className={`output-area ${fibResult !== '' ? 'has-value' : ''}`}>
            {fibResult !== '' ? fibResult : 'Series will appear here...'}
          </div>
        </div>
      </div>

      {/* Prime Checker Section */}
      <div className="card">
        <h2 className="card-title">Prime Checker</h2>
        <div className="input-group">
          <input
            type="number"
            className="input-field"
            placeholder="Enter a number to check (e.g., 17)"
            value={primeInput}
            onChange={(e) => setPrimeInput(e.target.value)}
          />
          <div className={`output-area ${primeResult !== '' ? 'has-value' : ''}`}>
            {primeResult !== '' ? primeResult : 'Status will appear here...'}
          </div>
        </div>
      </div>

      {/* Clear Button */}
      <div className="clear-btn-container">
        <button className="clear-btn" onClick={handleClear}>
          Clear All
        </button>
      </div>
    </div>
  )
}

export default App
