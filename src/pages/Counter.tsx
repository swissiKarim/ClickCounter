import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => setCount((c) => c + 1)
  const decrement = () => setCount((c) => Math.max(0, c - 1))
  const reset = () => setCount(0)

  return (
    <div>
      <h1>ClickCounter</h1>
      <p data-testid="count-value">Count: {count}</p>
      <button data-testid="count-plus" onClick={increment}>Plus</button>
      <button data-testid="count-minus" onClick={decrement}>Minus</button>
      <button data-testid="count-reset" onClick={reset}>Reset</button>
    </div>
  )
}

export default Counter
