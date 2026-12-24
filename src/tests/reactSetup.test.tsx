// @vitest-environment jsdom

import './reactTestSetup'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { render, renderHook, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

function TestCounter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>Count: {count}</p>

      <button type="button" onClick={() => setCount((previous) => previous + 1)}>
        Increment
      </button>
    </div>
  )
}

describe('React testing infrastructure', () => {
  it('renders React components into the simulated DOM', () => {
    render(<TestCounter />)

    expect(screen.getByText('Count: 0')).toBeInTheDocument()

    expect(screen.getByRole('button', { name: 'Increment' })).toBeVisible()
  })

  it('supports realistic user interactions and state updates', async () => {
    const user = userEvent.setup()

    render(<TestCounter />)

    const button = screen.getByRole('button', {
      name: 'Increment',
    })

    await user.click(button)

    expect(screen.getByText('Count: 1')).toBeInTheDocument()

    await user.click(button)

    expect(screen.getByText('Count: 2')).toBeInTheDocument()
  })

  it('cleans up rendered components between tests', () => {
    expect(screen.queryByRole('button', { name: 'Increment' })).not.toBeInTheDocument()
  })

  it('supports React hook testing', () => {
    const { result } = renderHook(() => useState(0))

    expect(result.current[0]).toBe(0)

    act(() => {
      result.current[1](5)
    })

    expect(result.current[0]).toBe(5)
  })

  it('supports keyboard interactions and focus assertions', async () => {
    const user = userEvent.setup()

    render(<TestCounter />)

    const button = screen.getByRole('button', {
      name: 'Increment',
    })

    await user.tab()

    expect(button).toHaveFocus()

    await user.keyboard('{Enter}')

    expect(screen.getByText('Count: 1')).toBeInTheDocument()
  })
})
