// @vitest-environment jsdom

import './reactTestSetup'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import InsurancePlanForm from '../components/calculator/InsurancePlanForm'
import CalculatorErrorSummary from '../components/calculator/CalculatorErrorSummary'
import CalculatorHero from '../components/calculator/CalculatorHero'
import { createEmptyPlanForm } from '../utils/calculatorFormDefaults'
import type { CalculatorFormErrors, InsurancePlanFormField } from '../types/calculatorForm'

describe('InsurancePlanForm supplemental interactions', () => {
  const textFieldCases: {
    label: RegExp
    field: InsurancePlanFormField
    value: string
  }[] = [
    {
      label: /plan name/i,
      field: 'name',
      value: 'A',
    },
    {
      label: /individual deductible/i,
      field: 'individualDeductible',
      value: '5',
    },
    {
      label: /family deductible/i,
      field: 'familyDeductible',
      value: '6',
    },
    {
      label: /individual out-of-pocket maximum/i,
      field: 'individualOutOfPocketMax',
      value: '7',
    },
    {
      label: /family out-of-pocket maximum/i,
      field: 'familyOutOfPocketMax',
      value: '8',
    },
    {
      label: /coinsurance/i,
      field: 'coinsurance',
      value: '2',
    },
  ]

  it.each(textFieldCases)(
    'communicates changes to $field correctly',
    async ({ label, field, value }) => {
      const user = userEvent.setup()
      const onChange = vi.fn()

      render(
        <InsurancePlanForm
          identifier="A"
          coverageType="family"
          values={createEmptyPlanForm()}
          errors={{}}
          onChange={onChange}
        />,
      )

      await user.type(screen.getByLabelText(label), value)

      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onChange).toHaveBeenCalledWith(field, value)
    },
  )

  it.each(['weekly', 'biweekly', 'semimonthly', 'monthly', 'annually'] as const)(
    'supports the %s payment frequency',
    async (frequency) => {
      const user = userEvent.setup()
      const onChange = vi.fn()

      render(
        <InsurancePlanForm
          identifier="A"
          coverageType="individual"
          values={{
            ...createEmptyPlanForm(),
            paymentFrequency: frequency === 'monthly' ? 'weekly' : 'monthly',
          }}
          errors={{}}
          onChange={onChange}
        />,
      )

      await user.selectOptions(screen.getByLabelText(/payment frequency/i), frequency)

      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onChange).toHaveBeenCalledWith('paymentFrequency', frequency)
    },
  )

  it('keeps Plan B interactions separate from Plan A', async () => {
    const user = userEvent.setup()
    const onChangeA = vi.fn()
    const onChangeB = vi.fn()

    render(
      <>
        <InsurancePlanForm
          identifier="A"
          coverageType="family"
          values={createEmptyPlanForm()}
          errors={{}}
          onChange={onChangeA}
        />

        <InsurancePlanForm
          identifier="B"
          coverageType="family"
          values={createEmptyPlanForm()}
          errors={{}}
          onChange={onChangeB}
        />
      </>,
    )

    const planB = screen.getByRole('group', {
      name: 'Plan B',
    })

    await user.type(within(planB).getByLabelText(/family deductible/i), '5')

    expect(onChangeB).toHaveBeenCalledWith('familyDeductible', '5')

    expect(onChangeA).not.toHaveBeenCalled()
  })

  it('requires financial inputs but leaves the plan name optional', () => {
    render(
      <InsurancePlanForm
        identifier="A"
        coverageType="family"
        values={createEmptyPlanForm()}
        errors={{}}
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByLabelText(/plan name/i)).not.toBeRequired()

    const requiredFields = [
      /^premium/i,
      /payment frequency/i,
      /individual deductible/i,
      /family deductible/i,
      /individual out-of-pocket maximum/i,
      /family out-of-pocket maximum/i,
      /coinsurance/i,
    ]

    for (const label of requiredFields) {
      expect(screen.getByLabelText(label)).toBeRequired()
    }
  })

  it('associates family coverage errors with the appropriate inputs', () => {
    const errors: CalculatorFormErrors = {
      'planA.familyDeductible': 'Enter a valid family deductible.',
      'planA.familyOutOfPocketMax': 'Enter a valid family out-of-pocket maximum.',
    }

    render(
      <InsurancePlanForm
        identifier="A"
        coverageType="family"
        values={createEmptyPlanForm()}
        errors={errors}
        onChange={vi.fn()}
      />,
    )

    const deductible = screen.getByLabelText(/family deductible/i)

    const outOfPocketMax = screen.getByLabelText(/family out-of-pocket maximum/i)

    expect(deductible).toHaveAttribute('aria-invalid', 'true')

    expect(deductible).toHaveAccessibleDescription(/Enter a valid family deductible/)

    expect(outOfPocketMax).toHaveAttribute('aria-invalid', 'true')

    expect(outOfPocketMax).toHaveAccessibleDescription(/Enter a valid family out-of-pocket maximum/)
  })
})

describe('CalculatorErrorSummary supplemental behavior', () => {
  const generalErrorCases = [
    {
      field: 'coverageType',
      label: 'Coverage type',
      message: 'Select a valid coverage type.',
    },
    {
      field: 'expenseScope',
      label: 'Expense scope',
      message: 'Select a valid expense scope.',
    },
    {
      field: 'medicalExpenses',
      label: 'Medical expenses',
      message: 'Enter a valid medical expense amount.',
    },
  ] as const

  it.each(generalErrorCases)(
    'displays $field errors without an invalid input link',
    ({ field, label, message }) => {
      render(<CalculatorErrorSummary errors={{ [field]: message }} />)

      expect(screen.getByText(label, { exact: true })).toBeInTheDocument()

      expect(screen.getByText(message, { exact: false })).toBeInTheDocument()

      expect(screen.queryByRole('link')).not.toBeInTheDocument()
    },
  )

  it('handles an unrecognized error field defensively', () => {
    const errors = {
      unexpectedField: 'An unexpected validation error occurred.',
    } as CalculatorFormErrors

    render(<CalculatorErrorSummary errors={errors} />)

    expect(screen.getByText('Calculator input')).toBeInTheDocument()

    expect(screen.getByText(/An unexpected validation error occurred/)).toBeInTheDocument()

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('handles a missing input target without throwing an error', async () => {
    const user = userEvent.setup()

    render(
      <CalculatorErrorSummary
        errors={{
          'planA.premium': 'Enter a valid premium.',
        }}
      />,
    )

    const link = screen.getByRole('link', {
      name: /Plan A.*Premium/i,
    })

    expect(document.getElementById('planA-premium')).toBeNull()

    await user.click(link)

    expect(link).toBeInTheDocument()
    expect(link).toHaveFocus()
  })

  it('exposes the error summary as a named accessible region', () => {
    render(
      <CalculatorErrorSummary
        errors={{
          'planA.premium': 'Enter a valid premium.',
        }}
      />,
    )

    expect(
      screen.getByRole('region', {
        name: 'Calculator validation errors',
      }),
    ).toBeInTheDocument()
  })
})

describe('CalculatorHero', () => {
  it('renders the primary calculator heading', () => {
    render(<CalculatorHero />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'How much is this actually going to cost me?',
      }),
    ).toBeInTheDocument()
  })

  it('communicates what the user needs to get started', () => {
    render(<CalculatorHero />)

    expect(screen.getByText("Grab your plan details. We'll handle the math.")).toBeInTheDocument()
  })

  it('renders the decorative illustration with empty alternative text', () => {
    const { container } = render(<CalculatorHero />)

    const illustration = container.querySelector('img')

    expect(illustration).toBeInTheDocument()
    expect(illustration).toHaveAttribute('alt', '')
    expect(illustration).toHaveAttribute('src')
    expect(illustration?.getAttribute('src')).not.toBe('')
  })

  it('communicates the application trust commitments', () => {
    render(<CalculatorHero />)

    expect(screen.getByText(/No accounts\..*No sales pitches\..*No B\.S\./)).toBeInTheDocument()
  })
})
