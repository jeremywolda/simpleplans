// @vitest-environment jsdom

import './reactTestSetup'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import InsurancePlanForm from '../components/calculator/InsurancePlanForm'
import CalculatorErrorSummary from '../components/calculator/CalculatorErrorSummary'
import ResetConfirmation from '../components/calculator/ResetConfirmation'
import { createEmptyPlanForm } from '../utils/calculatorFormDefaults'
import type { CalculatorFormErrors, InsurancePlanFormValues } from '../types/calculatorForm'

const standardPlan: InsurancePlanFormValues = {
  name: 'Standard PPO',
  premium: '214.44',
  paymentFrequency: 'biweekly',
  individualDeductible: '1100',
  familyDeductible: '2200',
  individualOutOfPocketMax: '6250',
  familyOutOfPocketMax: '12500',
  coinsurance: '20',
}

describe('InsurancePlanForm', () => {
  it('renders the correct plan identifier', () => {
    render(
      <InsurancePlanForm
        identifier="A"
        coverageType="individual"
        values={createEmptyPlanForm()}
        errors={{}}
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByRole('group', { name: 'Plan A' })).toBeInTheDocument()
  })

  it('renders the required individual coverage fields', () => {
    render(
      <InsurancePlanForm
        identifier="A"
        coverageType="individual"
        values={createEmptyPlanForm()}
        errors={{}}
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByLabelText(/plan name/i)).toBeInTheDocument()

    expect(screen.getByLabelText(/^premium/i)).toBeInTheDocument()

    expect(screen.getByLabelText(/payment frequency/i)).toBeInTheDocument()

    expect(screen.getByLabelText(/individual deductible/i)).toBeInTheDocument()

    expect(screen.getByLabelText(/individual out-of-pocket maximum/i)).toBeInTheDocument()

    expect(screen.getByLabelText(/coinsurance/i)).toBeInTheDocument()
  })

  it('hides family fields for individual coverage', () => {
    render(
      <InsurancePlanForm
        identifier="A"
        coverageType="individual"
        values={createEmptyPlanForm()}
        errors={{}}
        onChange={vi.fn()}
      />,
    )

    expect(screen.queryByLabelText(/family deductible/i)).not.toBeInTheDocument()

    expect(screen.queryByLabelText(/family out-of-pocket maximum/i)).not.toBeInTheDocument()
  })

  it('renders family fields for family coverage', () => {
    render(
      <InsurancePlanForm
        identifier="A"
        coverageType="family"
        values={createEmptyPlanForm()}
        errors={{}}
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByLabelText(/family deductible/i)).toBeInTheDocument()

    expect(screen.getByLabelText(/family out-of-pocket maximum/i)).toBeInTheDocument()

    expect(screen.getByLabelText(/individual deductible/i)).toBeInTheDocument()
  })

  it('displays existing controlled form values', () => {
    render(
      <InsurancePlanForm
        identifier="A"
        coverageType="family"
        values={standardPlan}
        errors={{}}
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByLabelText(/plan name/i)).toHaveValue('Standard PPO')

    expect(screen.getByLabelText(/^premium/i)).toHaveValue('214.44')

    expect(screen.getByLabelText(/payment frequency/i)).toHaveValue('biweekly')

    expect(screen.getByLabelText(/individual deductible/i)).toHaveValue('1100')

    expect(screen.getByLabelText(/family deductible/i)).toHaveValue('2200')

    expect(screen.getByLabelText(/individual out-of-pocket maximum/i)).toHaveValue('6250')

    expect(screen.getByLabelText(/family out-of-pocket maximum/i)).toHaveValue('12500')

    expect(screen.getByLabelText(/coinsurance/i)).toHaveValue('20')
  })

  it('communicates premium changes through its callback', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(
      <InsurancePlanForm
        identifier="A"
        coverageType="individual"
        values={createEmptyPlanForm()}
        errors={{}}
        onChange={onChange}
      />,
    )

    await user.type(screen.getByLabelText(/^premium/i), '5')

    expect(onChange).toHaveBeenCalledWith('premium', '5')
  })

  it('communicates payment frequency changes', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(
      <InsurancePlanForm
        identifier="A"
        coverageType="individual"
        values={createEmptyPlanForm()}
        errors={{}}
        onChange={onChange}
      />,
    )

    await user.selectOptions(screen.getByLabelText(/payment frequency/i), 'biweekly')

    expect(onChange).toHaveBeenCalledWith('paymentFrequency', 'biweekly')
  })

  it('displays field errors and associates them with their inputs', () => {
    const errors: CalculatorFormErrors = {
      'planA.premium': 'Enter a valid premium.',
    }

    render(
      <InsurancePlanForm
        identifier="A"
        coverageType="individual"
        values={createEmptyPlanForm()}
        errors={errors}
        onChange={vi.fn()}
      />,
    )

    const premiumInput = screen.getByLabelText(/^premium/i)

    expect(screen.getByText('Enter a valid premium.')).toBeInTheDocument()

    expect(premiumInput).toHaveAttribute('aria-invalid', 'true')

    expect(premiumInput).toHaveAccessibleDescription(/Enter a valid premium\./)
  })

  it('does not display Plan B errors inside Plan A', () => {
    const errors: CalculatorFormErrors = {
      'planB.premium': 'Plan B premium is invalid.',
    }

    render(
      <InsurancePlanForm
        identifier="A"
        coverageType="individual"
        values={createEmptyPlanForm()}
        errors={errors}
        onChange={vi.fn()}
      />,
    )

    expect(screen.queryByText('Plan B premium is invalid.')).not.toBeInTheDocument()
  })

  it('maintains distinct input identifiers for both plans', () => {
    render(
      <>
        <InsurancePlanForm
          identifier="A"
          coverageType="individual"
          values={createEmptyPlanForm()}
          errors={{}}
          onChange={vi.fn()}
        />

        <InsurancePlanForm
          identifier="B"
          coverageType="individual"
          values={createEmptyPlanForm()}
          errors={{}}
          onChange={vi.fn()}
        />
      </>,
    )

    const planA = screen.getByRole('group', {
      name: 'Plan A',
    })

    const planB = screen.getByRole('group', {
      name: 'Plan B',
    })

    const premiumA = within(planA).getByLabelText(/^premium/i)
    const premiumB = within(planB).getByLabelText(/^premium/i)

    expect(premiumA).toHaveAttribute('id', 'planA-premium')
    expect(premiumB).toHaveAttribute('id', 'planB-premium')
    expect(premiumA.id).not.toBe(premiumB.id)
  })
})

describe('CalculatorErrorSummary', () => {
  it('renders nothing when no errors exist', () => {
    const { container } = render(<CalculatorErrorSummary errors={{}} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('renders the validation summary heading', () => {
    render(
      <CalculatorErrorSummary
        errors={{
          'planA.premium': 'Enter a valid premium.',
        }}
      />,
    )

    expect(screen.getByText("Something doesn't add up.")).toBeInTheDocument()
  })

  it('displays errors for multiple plans', () => {
    render(
      <CalculatorErrorSummary
        errors={{
          'planA.premium': 'Enter a valid premium.',
          'planB.coinsurance': 'Enter valid coinsurance.',
        }}
      />,
    )

    expect(screen.getByText(/Enter a valid premium\./)).toBeInTheDocument()

    expect(screen.getByText(/Enter valid coinsurance\./)).toBeInTheDocument()

    expect(
      screen.getByRole('link', {
        name: /Plan A.*Premium/i,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', {
        name: /Plan B.*Coinsurance/i,
      }),
    ).toBeInTheDocument()
  })

  it('links field errors to their corresponding inputs', () => {
    render(
      <CalculatorErrorSummary
        errors={{
          'planA.premium': 'Enter a valid premium.',
        }}
      />,
    )

    expect(
      screen.getByRole('link', {
        name: /Plan A.*Premium/i,
      }),
    ).toHaveAttribute('href', '#planA-premium')
  })

  it('focuses the corresponding input when an error link is clicked', async () => {
    const user = userEvent.setup()

    render(
      <>
        <CalculatorErrorSummary
          errors={{
            'planA.premium': 'Enter a valid premium.',
          }}
        />

        <label htmlFor="planA-premium">Premium</label>
        <input id="planA-premium" />
      </>,
    )

    await user.click(
      screen.getByRole('link', {
        name: /Plan A.*Premium/i,
      }),
    )

    expect(screen.getByLabelText('Premium')).toHaveFocus()
  })
})

describe('ResetConfirmation', () => {
  it('renders the confirmation heading and explanation', () => {
    render(<ResetConfirmation onConfirm={vi.fn()} onCancel={vi.fn()} />)

    expect(
      screen.getByRole('heading', {
        name: 'Back to square one?',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText(/This will clear all your plan information and calculation results/),
    ).toBeInTheDocument()
  })

  it('renders both confirmation actions', () => {
    render(<ResetConfirmation onConfirm={vi.fn()} onCancel={vi.fn()} />)

    expect(
      screen.getByRole('button', {
        name: 'Keep my numbers',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', {
        name: 'Yes, start over',
      }),
    ).toBeInTheDocument()
  })

  it('calls only the confirmation callback when reset is confirmed', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    const onCancel = vi.fn()

    render(<ResetConfirmation onConfirm={onConfirm} onCancel={onCancel} />)

    await user.click(
      screen.getByRole('button', {
        name: 'Yes, start over',
      }),
    )

    expect(onConfirm).toHaveBeenCalledTimes(1)
    expect(onCancel).not.toHaveBeenCalled()
  })

  it('calls only the cancellation callback when reset is canceled', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    const onCancel = vi.fn()

    render(<ResetConfirmation onConfirm={onConfirm} onCancel={onCancel} />)

    await user.click(
      screen.getByRole('button', {
        name: 'Keep my numbers',
      }),
    )

    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('receives focus when mounted', () => {
    render(<ResetConfirmation onConfirm={vi.fn()} onCancel={vi.fn()} />)

    expect(
      screen.getByRole('group', {
        name: 'Back to square one?',
      }),
    ).toHaveFocus()
  })

  it('supports Escape-key cancellation', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    const onCancel = vi.fn()

    render(<ResetConfirmation onConfirm={onConfirm} onCancel={onCancel} />)

    await user.keyboard('{Escape}')

    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('prioritizes cancellation in keyboard navigation and avoids form submission', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    const onConfirm = vi.fn()
    const onCancel = vi.fn()

    render(
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        <ResetConfirmation onConfirm={onConfirm} onCancel={onCancel} />
      </form>,
    )

    await user.tab()

    expect(
      screen.getByRole('button', {
        name: 'Keep my numbers',
      }),
    ).toHaveFocus()

    await user.keyboard('{Enter}')

    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(onSubmit).not.toHaveBeenCalled()

    await user.tab()

    expect(
      screen.getByRole('button', {
        name: 'Yes, start over',
      }),
    ).toHaveFocus()

    await user.keyboard('{Enter}')

    expect(onConfirm).toHaveBeenCalledTimes(1)
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
