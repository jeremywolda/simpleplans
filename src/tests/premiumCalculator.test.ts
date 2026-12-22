import { describe, expect, it } from 'vitest'
import { calculateAnnualPremium, getPaymentsPerYear } from '../engine/premiumCalculator'
import type { PaymentFrequency } from '../types/calculator'

describe('getPaymentsPerYear', () => {
  const paymentFrequencyCases: [PaymentFrequency, number][] = [
    ['weekly', 52],
    ['biweekly', 26],
    ['semimonthly', 24],
    ['monthly', 12],
    ['annually', 1],
  ]

  it.each(paymentFrequencyCases)(
    'returns the correct annual payment count for %s',
    (frequency, expected) => {
      expect(getPaymentsPerYear(frequency)).toBe(expected)
    },
  )
})

describe('calculateAnnualPremium', () => {
  const annualPremiumCases: [PaymentFrequency, number, number][] = [
    ['weekly', 10000, 520000],
    ['biweekly', 20000, 520000],
    ['semimonthly', 20000, 480000],
    ['monthly', 50000, 600000],
    ['annually', 600000, 600000],
  ]

  it.each(annualPremiumCases)(
    'correctly annualizes a %s premium',
    (frequency, premium, expected) => {
      expect(calculateAnnualPremium(premium, frequency)).toBe(expected)
    },
  )

  it('returns zero for a zero-dollar premium', () => {
    expect(calculateAnnualPremium(0, 'monthly')).toBe(0)
  })

  it('preserves cent-level monetary precision', () => {
    expect(calculateAnnualPremium(21444, 'biweekly')).toBe(557544)
  })

  it('correctly annualizes a one-cent premium', () => {
    expect(calculateAnnualPremium(1, 'monthly')).toBe(12)
  })

  it('distinguishes biweekly from semimonthly payments', () => {
    const premium = 20000

    const biweekly = calculateAnnualPremium(premium, 'biweekly')
    const semimonthly = calculateAnnualPremium(premium, 'semimonthly')

    expect(biweekly - semimonthly).toBe(40000)
  })

  it('produces equivalent annual costs for equivalent premiums', () => {
    const monthly = calculateAnnualPremium(50000, 'monthly')
    const annually = calculateAnnualPremium(600000, 'annually')

    expect(monthly).toBe(annually)
  })
})
