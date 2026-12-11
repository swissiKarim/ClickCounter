import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Counter from './Counter'

function renderCounter() {
  return render(
    <MemoryRouter>
      <Counter />
    </MemoryRouter>,
  )
}

describe('Counter', () => {
  it('shows Count: 0 on initial render', () => {
    renderCounter()
    expect(screen.getByTestId('count-value')).toHaveTextContent('Count: 0')
  })

  it('increments count on Plus click', async () => {
    renderCounter()
    await userEvent.click(screen.getByTestId('count-plus'))
    expect(screen.getByTestId('count-value')).toHaveTextContent('Count: 1')
  })

  it('resets count on Reset click', async () => {
    renderCounter()
    await userEvent.click(screen.getByTestId('count-plus'))
    await userEvent.click(screen.getByTestId('count-plus'))
    await userEvent.click(screen.getByTestId('count-reset'))
    expect(screen.getByTestId('count-value')).toHaveTextContent('Count: 0')
  })

  it('does not go below 0 on Minus click', async () => {
    renderCounter()
    await userEvent.click(screen.getByTestId('count-minus'))
    expect(screen.getByTestId('count-value')).toHaveTextContent('Count: 0')
  })
})
