// @vitest-environment jsdom

import './reactTestSetup'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import CalculatorModeSelector from '../components/calculator/CalculatorModeSelector'
import CoverageTypeSelector from '../components/calculator/CoverageTypeSelector'
import ExpenseScopeSelector from '../components/calculator/ExpenseScopeSelector'

describe('CalculatorModeSelector', () => {
  it('renders both calculator mode options', () => {
    render(<CalculatorModeSelector value="single" onChange={vi.fn()} />)

    expect(screen.getByRole('radio', { name: 'Model one plan' })).toBeInTheDocument()

    expect(screen.getByRole('radio', { name: 'Compare two plans' })).toBeInTheDocument()
  })

  it('reflects the selected single-plan mode', () => {
    render(<CalculatorModeSelector value="single" onChange={vi.fn()} />)

    expect(screen.getByRole('radio', { name: 'Model one plan' })).toBeChecked()

    expect(screen.getByRole('radio', { name: 'Compare two plans' })).not.toBeChecked()
  })

  it('reflects the selected comparison mode', () => {
    render(<CalculatorModeSelector value="comparison" onChange={vi.fn()} />)

    expect(screen.getByRole('radio', { name: 'Compare two plans' })).toBeChecked()
  })

  it('requests comparison mode when selected', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<CalculatorModeSelector value="single" onChange={onChange} />)

    await user.click(screen.getByRole('radio', { name: 'Compare two plans' }))

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('comparison')
  })

  it('requests single-plan mode when selected', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<CalculatorModeSelector value="comparison" onChange={onChange} />)

    await user.click(screen.getByRole('radio', { name: 'Model one plan' }))

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('single')
  })
})

describe('CoverageTypeSelector', () => {
  it('renders individual and family coverage options', () => {
    render(<CoverageTypeSelector value="individual" onChange={vi.fn()} />)

    expect(screen.getByRole('radio', { name: /individual/i })).toBeInTheDocument()

    expect(screen.getByRole('radio', { name: /family/i })).toBeInTheDocument()
  })

  it('reflects individual coverage', () => {
    render(<CoverageTypeSelector value="individual" onChange={vi.fn()} />)

    expect(screen.getByRole('radio', { name: /individual/i })).toBeChecked()
  })

  it('reflects family coverage', () => {
    render(<CoverageTypeSelector value="family" onChange={vi.fn()} />)

    expect(screen.getByRole('radio', { name: /family/i })).toBeChecked()
  })

  it('requests family coverage when selected', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<CoverageTypeSelector value="individual" onChange={onChange} />)

    await user.click(screen.getByRole('radio', { name: /family/i }))

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('family')
  })

  it('requests individual coverage when selected', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<CoverageTypeSelector value="family" onChange={onChange} />)

    await user.click(screen.getByRole('radio', { name: /individual/i }))

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('individual')
  })
})

describe('ExpenseScopeSelector', () => {
  it('renders both expense scope options', () => {
    render(<ExpenseScopeSelector value="individual" onChange={vi.fn()} />)

    expect(screen.getByRole('radio', { name: 'One person' })).toBeInTheDocument()

    expect(screen.getByRole('radio', { name: 'The whole family' })).toBeInTheDocument()
  })

  it('reflects individual expense modeling', () => {
    render(<ExpenseScopeSelector value="individual" onChange={vi.fn()} />)

    expect(screen.getByRole('radio', { name: 'One person' })).toBeChecked()
  })

  it('reflects combined family expense modeling', () => {
    render(<ExpenseScopeSelector value="family" onChange={vi.fn()} />)

    expect(screen.getByRole('radio', { name: 'The whole family' })).toBeChecked()
  })

  it('requests combined family expenses when selected', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<ExpenseScopeSelector value="individual" onChange={onChange} />)

    await user.click(screen.getByRole('radio', { name: 'The whole family' }))

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('family')
  })

  it('requests individual expenses when selected', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<ExpenseScopeSelector value="family" onChange={onChange} />)

    await user.click(screen.getByRole('radio', { name: 'One person' }))

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('individual')
  })

  it('communicates the limitations of family expense modeling', () => {
    render(<ExpenseScopeSelector value="family" onChange={vi.fn()} />)

    expect(
      screen.getByText("Because family insurance wasn't complicated enough."),
    ).toBeInTheDocument()
  })
})
