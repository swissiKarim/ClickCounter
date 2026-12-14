import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>ClickCounter</h1>
      <p data-testid="count-value">Count: {count}</p>
      <button data-testid="count-plus" onClick={() => setCount((c) => c + 1)}>
        Plus
      </button>
      <button
        data-testid="count-minus"
        onClick={() => setCount((c) => Math.max(0, c - 1))}
      >
        Minus
      </button>
      <button data-testid="count-reset" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  )
}

export default Counter
