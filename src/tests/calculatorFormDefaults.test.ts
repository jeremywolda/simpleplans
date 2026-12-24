import { describe, expect, it } from 'vitest'
import { createEmptyPlanForm, createInitialCalculatorForm } from '../utils/calculatorFormDefaults'

describe('createEmptyPlanForm', () => {
  it('creates a plan with empty financial inputs', () => {
    expect(createEmptyPlanForm()).toEqual({
      name: '',
      premium: '',
      paymentFrequency: 'monthly',
      individualDeductible: '',
      familyDeductible: '',
      individualOutOfPocketMax: '',
      familyOutOfPocketMax: '',
      coinsurance: '',
    })
  })

  it('creates a new object on every invocation', () => {
    expect(createEmptyPlanForm()).not.toBe(createEmptyPlanForm())
  })

  it('does not retain changes from previously created forms', () => {
    const form = createEmptyPlanForm()

    form.premium = '500'
    form.name = 'Example Plan'

    const freshForm = createEmptyPlanForm()

    expect(freshForm.premium).toBe('')
    expect(freshForm.name).toBe('')
  })
})

describe('createInitialCalculatorForm', () => {
  it('defaults to single-plan mode', () => {
    expect(createInitialCalculatorForm().mode).toBe('single')
  })

  it('defaults to individual coverage', () => {
    expect(createInitialCalculatorForm().coverageType).toBe('individual')
  })

  it('defaults to individual expense modeling', () => {
    expect(createInitialCalculatorForm().expenseScope).toBe('individual')
  })

  it('initializes both insurance plan forms', () => {
    const form = createInitialCalculatorForm()

    expect(form.planA).toEqual(createEmptyPlanForm())
    expect(form.planB).toEqual(createEmptyPlanForm())
  })

  it('creates independent plan objects', () => {
    const form = createInitialCalculatorForm()

    expect(form.planA).not.toBe(form.planB)
  })

  it('does not allow changes to one plan to affect the other', () => {
    const form = createInitialCalculatorForm()

    form.planA.premium = '500'

    expect(form.planB.premium).toBe('')
  })

  it('creates independent calculator state objects', () => {
    const first = createInitialCalculatorForm()
    const second = createInitialCalculatorForm()

    expect(first).not.toBe(second)
    expect(first.planA).not.toBe(second.planA)
    expect(first.planB).not.toBe(second.planB)
  })

  it('restores default values when creating fresh state', () => {
    const form = createInitialCalculatorForm()

    form.mode = 'comparison'
    form.coverageType = 'family'
    form.expenseScope = 'family'
    form.planA.premium = '500'
    form.planB.premium = '700'

    const freshForm = createInitialCalculatorForm()

    expect(freshForm.mode).toBe('single')
    expect(freshForm.coverageType).toBe('individual')
    expect(freshForm.expenseScope).toBe('individual')
    expect(freshForm.planA.premium).toBe('')
    expect(freshForm.planB.premium).toBe('')
  })
})
