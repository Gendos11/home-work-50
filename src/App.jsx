import { memo, useCallback, useMemo, useRef, useState } from "react"
import "./App.css"

const expensiveSum = (n) => {
  let total = 0
  for (let i = 0; i < n * 4000; i += 1) {
    total += Math.sqrt(i + 1)
  }
  return Math.round(total)
}

const Item = ({ value, onToggle }) => {
  const renders = useRef(0)
  renders.current += 1

  return (
    <button className="item" onClick={() => onToggle(value)}>
      Item {value} (renders: {renders.current})
    </button>
  )
}

const MemoItem = memo(Item)

function App() {
  const [count, setCount] = useState(120)
  const [noise, setNoise] = useState(0)
  const [selected, setSelected] = useState(null)

  const plainCalcRuns = useRef(0)
  const memoCalcRuns = useRef(0)

  // Without memoization: recalculated on every render
  plainCalcRuns.current += 1
  const plainTotal = expensiveSum(count)

  // With memoization: recalculated only when count changes
  const memoTotal = useMemo(() => {
    memoCalcRuns.current += 1
    return expensiveSum(count)
  }, [count])

  const plainToggle = (value) => {
    setSelected(value)
  }

  const memoToggle = useCallback((value) => {
    setSelected(value)
  }, [])

  const items = Array.from({ length: 6 }, (_, index) => index + 1)

  return (
    <div className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">React memoization demo</p>
          <h1>Simple & clear example</h1>
          <p className="lead">
            Click "Rerender" to trigger a render with no data changes. The left
            block recalculates every time, the right block keeps memoized values.
          </p>
        </div>
        <button className="ghost" onClick={() => setNoise((value) => value + 1)}>
          Rerender ({noise})
        </button>
      </header>

      <section className="grid">
        <div className="card">
          <h2>Without memoization</h2>
          <p className="muted">useMemo/useCallback/React.memo are NOT used.</p>
          <div className="stats">
            <div>
              <span>Expensive sum</span>
              <strong>{plainTotal}</strong>
            </div>
            <div>
              <span>Calc runs</span>
              <strong>{plainCalcRuns.current}</strong>
            </div>
          </div>
          <div className="list">
            {items.map((value) => (
              <Item key={value} value={value} onToggle={plainToggle} />
            ))}
          </div>
        </div>

        <div className="card card--accent">
          <h2>With memoization</h2>
          <p className="muted">
            useMemo keeps the calculation. useCallback keeps the handler.
            React.memo keeps list items stable.
          </p>
          <div className="stats">
            <div>
              <span>Expensive sum</span>
              <strong>{memoTotal}</strong>
            </div>
            <div>
              <span>Calc runs</span>
              <strong>{memoCalcRuns.current}</strong>
            </div>
          </div>
          <div className="list">
            {items.map((value) => (
              <MemoItem key={value} value={value} onToggle={memoToggle} />
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        Selected item: {selected ?? "none"}
      </footer>
    </div>
  )
}

export default App
