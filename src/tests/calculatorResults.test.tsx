// @vitest-environment jsdom

import './reactTestSetup'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CostBreakdown from '../components/calculator/CostBreakdown'
import PlanResultCard from '../components/calculator/PlanResultCard'
import CalculatorResults from '../components/calculator/CalculatorResults'
import { calculateCalculatorResults } from '../utils/calculateCalculatorResults'
import type { InsurancePlan } from '../types/calculator'
import type { ValidatedCalculatorInputs } from '../utils/validateCalculatorForm'

const standardPlan: InsurancePlan = {
  name: 'Standard PPO',
  coverageType: 'individual',
  premium: 21444,
  paymentFrequency: 'biweekly',
  individualDeductible: 110000,
  individualOutOfPocketMax: 625000,
  coinsurance: 20,
}

const premierPlan: InsurancePlan = {
  name: 'Premier PPO',
  coverageType: 'individual',
  premium: 30340,
  paymentFrequency: 'biweekly',
  individualDeductible: 85000,
  individualOutOfPocketMax: 390000,
  coinsurance: 20,
}

const familyPlan: InsurancePlan = {
  ...standardPlan,
  coverageType: 'family',
  familyDeductible: 220000,
  familyOutOfPocketMax: 1250000,
}

function getSingleInputs(
  plan: InsurancePlan = standardPlan,
  expenseScope: 'individual' | 'family' = 'individual',
): ValidatedCalculatorInputs {
  return {
    mode: 'single',
    expenseScope,
    planA: plan,
  }
}

function getComparisonInputs(
  planA: InsurancePlan = standardPlan,
  planB: InsurancePlan = premierPlan,
): ValidatedCalculatorInputs {
  return {
    mode: 'comparison',
    expenseScope: 'individual',
    planA,
    planB,
  }
}

function getResults(inputs: ValidatedCalculatorInputs, medicalExpenses = 0) {
  const calculation = calculateCalculatorResults(inputs, medicalExpenses)

  if (!calculation.success) {
    throw new Error('Expected a successful calculation.')
  }

  return calculation.data
}

function getSingleEstimate(
  plan: InsurancePlan = standardPlan,
  expenseScope: 'individual' | 'family' = 'individual',
  medicalExpenses = 0,
) {
  const results = getResults(getSingleInputs(plan, expenseScope), medicalExpenses)

  if (results.mode !== 'single') {
    throw new Error('Expected single-plan results.')
  }

  return results.estimate
}

describe('CostBreakdown', () => {
  it('displays the insurance plan name', () => {
    render(
      <CostBreakdown planName="Standard PPO" annualPremium={557544} estimatedMedicalCost={0} />,
    )

    expect(
      screen.getByRole('heading', {
        name: 'Standard PPO',
      }),
    ).toBeInTheDocument()
  })

  it('displays the combined estimated annual cost', () => {
    render(
      <CostBreakdown
        planName="Standard PPO"
        annualPremium={557544}
        estimatedMedicalCost={288000}
      />,
    )

    expect(screen.getByText('$8,455.44')).toBeInTheDocument()
  })

  it('displays premium and medical cost amounts separately', () => {
    render(
      <CostBreakdown
        planName="Standard PPO"
        annualPremium={557544}
        estimatedMedicalCost={288000}
      />,
    )

    expect(screen.getByText('$5,575.44')).toBeInTheDocument()

    expect(screen.getByText('$2,880.00')).toBeInTheDocument()
  })

  it('handles a plan with zero estimated costs', () => {
    const { container } = render(
      <CostBreakdown planName="Zero-cost plan" annualPremium={0} estimatedMedicalCost={0} />,
    )

    expect(screen.getAllByText('$0.00').length).toBeGreaterThan(0)

    expect(container.innerHTML).not.toContain('NaN')
    expect(container.innerHTML).not.toContain('Infinity')
  })

  it('communicates that displayed costs are estimates', () => {
    render(
      <CostBreakdown planName="Standard PPO" annualPremium={557544} estimatedMedicalCost={0} />,
    )

    expect(screen.getByText(/An estimate, not a crystal ball/)).toBeInTheDocument()
  })
})

describe('PlanResultCard', () => {
  it('displays the plan identifier and name', () => {
    render(
      <PlanResultCard
        identifier="A"
        plan={standardPlan}
        estimate={getSingleEstimate()}
        expenseScope="individual"
      />,
    )

    expect(
      screen.getByRole('heading', {
        name: /Plan A.*Standard PPO/,
      }),
    ).toBeInTheDocument()
  })

  it('displays applicable individual plan limits', () => {
    render(
      <PlanResultCard
        identifier="A"
        plan={standardPlan}
        estimate={getSingleEstimate()}
        expenseScope="individual"
      />,
    )

    expect(screen.getByText('$1,100.00')).toBeInTheDocument()

    expect(screen.getByText('$6,250.00')).toBeInTheDocument()

    expect(screen.getByText('20%')).toBeInTheDocument()
  })

  it('displays applicable family limits for combined family expenses', () => {
    render(
      <PlanResultCard
        identifier="A"
        plan={familyPlan}
        estimate={getSingleEstimate(familyPlan, 'family')}
        expenseScope="family"
      />,
    )

    expect(screen.getByText('$2,200.00')).toBeInTheDocument()

    expect(screen.getByText('$12,500.00')).toBeInTheDocument()

    expect(screen.getByText('$18,075.44')).toBeInTheDocument()
  })

  it('uses individual limits when modeling one person on family coverage', () => {
    render(
      <PlanResultCard
        identifier="A"
        plan={familyPlan}
        estimate={getSingleEstimate(familyPlan, 'individual')}
        expenseScope="individual"
      />,
    )

    expect(screen.getByText('$1,100.00')).toBeInTheDocument()

    expect(screen.getByText('$6,250.00')).toBeInTheDocument()

    expect(screen.getByText('$11,825.44')).toBeInTheDocument()

    expect(screen.queryByText('$12,500.00')).not.toBeInTheDocument()
  })
})

describe('CalculatorResults', () => {
  it('renders the results heading and single-plan estimate', () => {
    const inputs = getSingleInputs()

    render(
      <CalculatorResults
        onMedicalExpensesChange={() => {}}
        inputs={inputs}
        results={getResults(inputs)}
      />,
    )

    expect(
      screen.getByRole('heading', {
        name: 'The financial damage.',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: /Plan A.*Standard PPO/,
      }),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('heading', {
        name: 'How do they stack up?',
      }),
    ).not.toBeInTheDocument()
  })

  it('renders both plans in comparison mode', () => {
    const inputs = getComparisonInputs()

    render(
      <CalculatorResults
        onMedicalExpensesChange={() => {}}
        inputs={inputs}
        results={getResults(inputs)}
      />,
    )

    expect(
      screen.getByRole('heading', {
        name: /Plan A.*Standard PPO/,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: /Plan B.*Premier PPO/,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'How do they stack up?',
      }),
    ).toBeInTheDocument()
  })

  it('displays the cost difference when Plan A is less expensive', () => {
    const inputs = getComparisonInputs()

    render(
      <CalculatorResults
        onMedicalExpensesChange={() => {}}
        inputs={inputs}
        results={getResults(inputs)}
      />,
    )

    expect(
      screen.getByText(/Plan A.*Standard PPO.*lower estimated annual cost/i),
    ).toBeInTheDocument()

    expect(screen.getByText('$2,312.96')).toBeInTheDocument()
  })

  it('displays the cost difference when Plan B is less expensive', () => {
    const inputs = getComparisonInputs()

    render(
      <CalculatorResults
        onMedicalExpensesChange={() => {}}
        inputs={inputs}
        results={getResults(inputs, 10000000)}
      />,
    )

    expect(
      screen.getByText(/Plan B.*Premier PPO.*lower estimated annual cost/i),
    ).toBeInTheDocument()

    expect(screen.getByText('$37.04')).toBeInTheDocument()
  })

  it('communicates when both plans have equal estimated costs', () => {
    const inputs = getComparisonInputs(standardPlan, {
      ...standardPlan,
      name: 'Equivalent PPO',
    })

    render(
      <CalculatorResults
        onMedicalExpensesChange={() => {}}
        inputs={inputs}
        results={getResults(inputs)}
      />,
    )

    expect(screen.getByText(/Both plans have the same estimated annual cost/)).toBeInTheDocument()
  })

  it('communicates individual coverage', () => {
    const inputs = getSingleInputs()

    render(
      <CalculatorResults
        onMedicalExpensesChange={() => {}}
        inputs={inputs}
        results={getResults(inputs)}
      />,
    )

    expect(screen.getByText('Individual coverage')).toBeInTheDocument()
  })

  it('communicates combined family expense modeling', () => {
    const inputs = getSingleInputs(familyPlan, 'family')

    render(
      <CalculatorResults
        onMedicalExpensesChange={() => {}}
        inputs={inputs}
        results={getResults(inputs)}
      />,
    )

    expect(screen.getByText('Family coverage')).toBeInTheDocument()

    expect(screen.getByText('Combined family expenses')).toBeInTheDocument()
  })

  it('displays the modeled annual medical expense amount', () => {
    const inputs = getSingleInputs()

    render(
      <CalculatorResults
        onMedicalExpensesChange={() => {}}
        inputs={inputs}
        results={getResults(inputs, 1000000)}
      />,
    )

    const slider = screen.getByRole('slider', {
      name: 'Modeled annual medical expenses',
    })

    expect(slider).toHaveValue('1000000')
    expect(slider).toHaveAttribute('aria-valuetext', '$10,000.00')
    expect(screen.getByRole('status')).toHaveTextContent('$10,000.00')

    expect(screen.getByText('$8,455.44')).toBeInTheDocument()
  })

  it('communicates the limitations of the calculation model', () => {
    const inputs = getSingleInputs()

    render(
      <CalculatorResults
        onMedicalExpensesChange={() => {}}
        inputs={inputs}
        results={getResults(inputs)}
      />,
    )

    expect(screen.getByText('A little fine print.')).toBeInTheDocument()

    expect(screen.getByText(/We're doing math, not predicting the future/)).toBeInTheDocument()
  })

  it('handles mismatched input and result modes defensively', () => {
    const inputs = getSingleInputs()
    const comparisonResults = getResults(getComparisonInputs())

    render(
      <CalculatorResults
        onMedicalExpensesChange={() => {}}
        inputs={inputs}
        results={comparisonResults}
      />,
    )

    expect(screen.getByText(/We couldn't match your calculation results/)).toBeInTheDocument()

    expect(
      screen.queryByRole('heading', {
        name: 'The financial damage.',
      }),
    ).not.toBeInTheDocument()
  })
})
