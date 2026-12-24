// @vitest-environment jsdom

import './reactTestSetup'
import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useCalculator } from '../hooks/useCalculator'
import { createInitialCalculatorForm } from '../utils/calculatorFormDefaults'
import { MEDICAL_EXPENSE_CONFIG } from '../config/calculator'
import type { InsurancePlanFormValues, PlanIdentifier } from '../types/calculatorForm'

type CalculatorHook = ReturnType<typeof useCalculator>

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

const premierPlan: InsurancePlanFormValues = {
  name: 'Premier PPO',
  premium: '303.40',
  paymentFrequency: 'biweekly',
  individualDeductible: '850',
  familyDeductible: '1700',
  individualOutOfPocketMax: '3900',
  familyOutOfPocketMax: '7800',
  coinsurance: '20',
}

function populatePlan(
  calculator: CalculatorHook,
  identifier: PlanIdentifier,
  plan: InsurancePlanFormValues,
): void {
  calculator.updatePlan(identifier, 'name', plan.name)
  calculator.updatePlan(identifier, 'premium', plan.premium)
  calculator.updatePlan(identifier, 'paymentFrequency', plan.paymentFrequency)
  calculator.updatePlan(identifier, 'individualDeductible', plan.individualDeductible)
  calculator.updatePlan(identifier, 'familyDeductible', plan.familyDeductible)
  calculator.updatePlan(identifier, 'individualOutOfPocketMax', plan.individualOutOfPocketMax)
  calculator.updatePlan(identifier, 'familyOutOfPocketMax', plan.familyOutOfPocketMax)
  calculator.updatePlan(identifier, 'coinsurance', plan.coinsurance)
}

function setupValidCalculator() {
  const hook = renderHook(() => useCalculator())

  act(() => {
    populatePlan(hook.result.current, 'A', standardPlan)
  })

  return hook
}

function setupSubmittedCalculator() {
  const hook = setupValidCalculator()

  act(() => {
    hook.result.current.submitForm()
  })

  return hook
}

describe('useCalculator', () => {
  describe('initial state', () => {
    it('initializes the calculator with the expected form defaults', () => {
      const { result } = renderHook(() => useCalculator())

      expect(result.current.form).toEqual(createInitialCalculatorForm())
      expect(result.current.isComparisonMode).toBe(false)
      expect(result.current.isFamilyCoverage).toBe(false)
    })

    it('initializes without errors, submissions, or results', () => {
      const { result } = renderHook(() => useCalculator())

      expect(result.current.errors).toEqual({})
      expect(result.current.submittedInputs).toBeNull()
      expect(result.current.results).toBeNull()
      expect(result.current.calculationErrors).toEqual([])
      expect(result.current.medicalExpenses).toBe(MEDICAL_EXPENSE_CONFIG.initial)
    })
  })

  describe('calculator mode', () => {
    it('switches between single and comparison modes', () => {
      const { result } = renderHook(() => useCalculator())

      act(() => {
        result.current.updateMode('comparison')
      })

      expect(result.current.form.mode).toBe('comparison')
      expect(result.current.isComparisonMode).toBe(true)

      act(() => {
        result.current.updateMode('single')
      })

      expect(result.current.form.mode).toBe('single')
      expect(result.current.isComparisonMode).toBe(false)
    })

    it('preserves Plan B information when switching modes', () => {
      const { result } = renderHook(() => useCalculator())

      act(() => {
        result.current.updateMode('comparison')
        populatePlan(result.current, 'B', premierPlan)
      })

      act(() => {
        result.current.updateMode('single')
      })

      expect(result.current.form.planB).toEqual(premierPlan)

      act(() => {
        result.current.updateMode('comparison')
      })

      expect(result.current.form.planB).toEqual(premierPlan)
    })

    it('invalidates submitted results when changing modes', () => {
      const { result } = setupSubmittedCalculator()

      expect(result.current.results).not.toBeNull()

      act(() => {
        result.current.updateMode('comparison')
      })

      expect(result.current.submittedInputs).toBeNull()
      expect(result.current.results).toBeNull()
      expect(result.current.form.planA).toEqual(standardPlan)
    })
  })

  describe('coverage and expense scope', () => {
    it('supports family coverage', () => {
      const { result } = renderHook(() => useCalculator())

      act(() => {
        result.current.updateCoverageType('family')
      })

      expect(result.current.form.coverageType).toBe('family')
      expect(result.current.isFamilyCoverage).toBe(true)
    })

    it('supports combined family expense modeling', () => {
      const { result } = renderHook(() => useCalculator())

      act(() => {
        result.current.updateCoverageType('family')
      })

      act(() => {
        result.current.updateExpenseScope('family')
      })

      expect(result.current.form.expenseScope).toBe('family')
    })

    it('restores individual expense scope when switching to individual coverage', () => {
      const { result } = renderHook(() => useCalculator())

      act(() => {
        result.current.updateCoverageType('family')
        result.current.updateExpenseScope('family')
      })

      act(() => {
        result.current.updateCoverageType('individual')
      })

      expect(result.current.form.coverageType).toBe('individual')
      expect(result.current.form.expenseScope).toBe('individual')
      expect(result.current.isFamilyCoverage).toBe(false)

      act(() => {
        result.current.updateExpenseScope('family')
      })

      expect(result.current.form.expenseScope).toBe('individual')
    })

    it('preserves family inputs while invalidating previous calculations', () => {
      const { result } = setupSubmittedCalculator()

      act(() => {
        result.current.updateCoverageType('family')
      })

      expect(result.current.results).toBeNull()
      expect(result.current.form.planA.familyDeductible).toBe('2200')
      expect(result.current.form.planA.familyOutOfPocketMax).toBe('12500')

      act(() => {
        result.current.updateCoverageType('individual')
      })

      expect(result.current.form.planA.familyDeductible).toBe('2200')
    })
  })

  describe('plan input management', () => {
    it('updates individual plan fields', () => {
      const { result } = renderHook(() => useCalculator())

      act(() => {
        result.current.updatePlan('A', 'premium', '300')
      })

      expect(result.current.form.planA.premium).toBe('300')
    })

    it('keeps Plan A and Plan B information independent', () => {
      const { result } = renderHook(() => useCalculator())

      act(() => {
        populatePlan(result.current, 'A', standardPlan)
        populatePlan(result.current, 'B', premierPlan)
      })

      expect(result.current.form.planA).toEqual(standardPlan)
      expect(result.current.form.planB).toEqual(premierPlan)

      act(() => {
        result.current.updatePlan('B', 'premium', '400')
      })

      expect(result.current.form.planA.premium).toBe('214.44')
      expect(result.current.form.planB.premium).toBe('400')
    })

    it('invalidates results when an existing plan is edited', () => {
      const { result } = setupSubmittedCalculator()

      expect(result.current.results).not.toBeNull()

      act(() => {
        result.current.updatePlan('A', 'premium', '215.44')
      })

      expect(result.current.form.planA.premium).toBe('215.44')
      expect(result.current.submittedInputs).toBeNull()
      expect(result.current.results).toBeNull()
      expect(result.current.medicalExpenses).toBe(MEDICAL_EXPENSE_CONFIG.initial)
    })
  })

  describe('form validation', () => {
    it('rejects incomplete submissions', () => {
      const { result } = renderHook(() => useCalculator())

      act(() => {
        const submission = result.current.submitForm()

        expect(submission.success).toBe(false)
      })

      expect(Object.keys(result.current.errors).length).toBeGreaterThan(0)
      expect(result.current.submittedInputs).toBeNull()
      expect(result.current.results).toBeNull()
    })

    it('clears relevant field errors when inputs are edited', () => {
      const { result } = renderHook(() => useCalculator())

      act(() => {
        result.current.submitForm()
      })

      expect(result.current.errors['planA.premium']).toBeDefined()

      act(() => {
        result.current.updatePlan('A', 'premium', '300')
      })

      expect(result.current.errors['planA.premium']).toBeUndefined()

      expect(result.current.errors['planA.individualDeductible']).toBeDefined()
    })

    it('clears validation errors after a successful submission', () => {
      const { result } = renderHook(() => useCalculator())

      act(() => {
        result.current.submitForm()
      })

      expect(Object.keys(result.current.errors).length).toBeGreaterThan(0)

      act(() => {
        populatePlan(result.current, 'A', standardPlan)
      })

      act(() => {
        result.current.submitForm()
      })

      expect(result.current.errors).toEqual({})
      expect(result.current.results).not.toBeNull()
    })
  })

  describe('calculation and submission', () => {
    it('calculates a valid single-plan estimate', () => {
      const { result } = setupSubmittedCalculator()

      const results = result.current.results

      expect(results?.mode).toBe('single')

      if (results?.mode !== 'single') {
        throw new Error('Expected single-plan results.')
      }

      expect(results.estimate.annualPremium).toBe(557544)
      expect(results.estimate.estimatedMedicalCost).toBe(0)
      expect(results.estimate.estimatedAnnualCost).toBe(557544)
      expect(results.estimate.premiumPlusOutOfPocketMax).toBe(1182544)
    })

    it('calculates valid comparison results', () => {
      const { result } = setupValidCalculator()

      act(() => {
        result.current.updateMode('comparison')
        populatePlan(result.current, 'B', premierPlan)
      })

      act(() => {
        result.current.submitForm()
      })

      const results = result.current.results

      expect(results?.mode).toBe('comparison')

      if (results?.mode !== 'comparison') {
        throw new Error('Expected comparison results.')
      }

      expect(results.comparison.planA.estimatedAnnualCost).toBe(557544)

      expect(results.comparison.planB.estimatedAnnualCost).toBe(788840)

      expect(results.comparison.costDifference).toBe(231296)
      expect(results.comparison.lowerCostPlan).toBe('A')
    })

    it('stores normalized insurance information in the submitted snapshot', () => {
      const { result } = setupSubmittedCalculator()

      expect(result.current.form.planA.premium).toBe('214.44')
      expect(result.current.submittedInputs?.planA.premium).toBe(21444)

      expect(result.current.submittedInputs?.planA.individualDeductible).toBe(110000)
    })

    it('calculates updated results after editing and resubmitting', () => {
      const { result } = setupSubmittedCalculator()

      act(() => {
        result.current.updatePlan('A', 'premium', '215.44')
      })

      expect(result.current.results).toBeNull()

      act(() => {
        result.current.submitForm()
      })

      const results = result.current.results

      if (results?.mode !== 'single') {
        throw new Error('Expected single-plan results.')
      }

      expect(results.estimate.annualPremium).toBe(560144)
      expect(results.estimate.estimatedAnnualCost).toBe(560144)
    })
  })

  describe('medical expense state', () => {
    it('ignores expense changes before a successful submission', () => {
      const { result } = renderHook(() => useCalculator())

      act(() => {
        result.current.updateMedicalExpenses(1000000)
      })

      expect(result.current.medicalExpenses).toBe(MEDICAL_EXPENSE_CONFIG.initial)
    })

    it('recalculates results when modeled medical expenses change', () => {
      const { result } = setupSubmittedCalculator()

      act(() => {
        result.current.updateMedicalExpenses(1000000)
      })

      expect(result.current.medicalExpenses).toBe(1000000)

      const results = result.current.results

      if (results?.mode !== 'single') {
        throw new Error('Expected single-plan results.')
      }

      expect(results.estimate.estimatedMedicalCost).toBe(288000)
      expect(results.estimate.estimatedAnnualCost).toBe(845544)
    })

    it('rejects invalid or unsupported expense values', () => {
      const { result } = setupSubmittedCalculator()

      const invalidValues = [
        -1,
        Number.NaN,
        Number.POSITIVE_INFINITY,
        0.5,
        MEDICAL_EXPENSE_CONFIG.maximum + MEDICAL_EXPENSE_CONFIG.step,
        MEDICAL_EXPENSE_CONFIG.minimum + 1,
      ]

      for (const value of invalidValues) {
        act(() => {
          result.current.updateMedicalExpenses(value)
        })

        expect(result.current.medicalExpenses).toBe(MEDICAL_EXPENSE_CONFIG.initial)
      }
    })

    it('restores initial expenses when submitting the form again', () => {
      const { result } = setupSubmittedCalculator()

      act(() => {
        result.current.updateMedicalExpenses(1000000)
      })

      expect(result.current.medicalExpenses).toBe(1000000)

      act(() => {
        result.current.submitForm()
      })

      expect(result.current.medicalExpenses).toBe(MEDICAL_EXPENSE_CONFIG.initial)
    })
  })

  describe('reset functionality', () => {
    it('restores all form defaults, including hidden plan information', () => {
      const { result } = renderHook(() => useCalculator())

      act(() => {
        result.current.updateMode('comparison')
        result.current.updateCoverageType('family')
        result.current.updateExpenseScope('family')

        populatePlan(result.current, 'A', standardPlan)
        populatePlan(result.current, 'B', premierPlan)
      })

      act(() => {
        result.current.resetCalculator()
      })

      expect(result.current.form).toEqual(createInitialCalculatorForm())

      expect(result.current.isComparisonMode).toBe(false)
      expect(result.current.isFamilyCoverage).toBe(false)
    })

    it('clears existing validation errors', () => {
      const { result } = renderHook(() => useCalculator())

      act(() => {
        result.current.submitForm()
      })

      expect(Object.keys(result.current.errors).length).toBeGreaterThan(0)

      act(() => {
        result.current.resetCalculator()
      })

      expect(result.current.errors).toEqual({})
    })

    it('clears submissions, results, and modeled medical expenses', () => {
      const { result } = setupSubmittedCalculator()

      act(() => {
        result.current.updateMedicalExpenses(1000000)
      })

      expect(result.current.results).not.toBeNull()
      expect(result.current.medicalExpenses).toBe(1000000)

      act(() => {
        result.current.resetCalculator()
      })

      expect(result.current.submittedInputs).toBeNull()
      expect(result.current.results).toBeNull()
      expect(result.current.calculationErrors).toEqual([])
      expect(result.current.medicalExpenses).toBe(MEDICAL_EXPENSE_CONFIG.initial)
    })

    it('supports a new successful calculation after resetting', () => {
      const { result } = setupSubmittedCalculator()

      act(() => {
        result.current.resetCalculator()
      })

      act(() => {
        populatePlan(result.current, 'A', premierPlan)
      })

      act(() => {
        result.current.submitForm()
      })

      const results = result.current.results

      if (results?.mode !== 'single') {
        throw new Error('Expected single-plan results.')
      }

      expect(results.estimate.annualPremium).toBe(788840)
      expect(results.estimate.estimatedAnnualCost).toBe(788840)
      expect(result.current.errors).toEqual({})
    })
  })
})
