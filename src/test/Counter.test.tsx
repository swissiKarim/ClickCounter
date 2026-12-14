import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Counter from '../pages/Counter.tsx'

function renderCounter() {
  return render(
    <MemoryRouter>
      <Counter />
    </MemoryRouter>,
  )
}

describe('Counter', () => {
  it('shows Count: 0 on initial load', () => {
    renderCounter()
    expect(screen.getByTestId('count-value')).toHaveTextContent('Count: 0')
  })

  it('increments count by 1 on Plus click', () => {
    renderCounter()
    fireEvent.click(screen.getByTestId('count-plus'))
    expect(screen.getByTestId('count-value')).toHaveTextContent('Count: 1')
  })

  it('resets to 0 after two Plus clicks and Reset', () => {
    renderCounter()
    fireEvent.click(screen.getByTestId('count-plus'))
    fireEvent.click(screen.getByTestId('count-plus'))
    fireEvent.click(screen.getByTestId('count-reset'))
    expect(screen.getByTestId('count-value')).toHaveTextContent('Count: 0')
  })

  it('does not go below 0 when Minus clicked at 0', () => {
    renderCounter()
    fireEvent.click(screen.getByTestId('count-minus'))
    expect(screen.getByTestId('count-value')).toHaveTextContent('Count: 0')
  })
})
