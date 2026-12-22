import { describe, expect, it } from 'vitest'
import { calculateMedicalCost } from '../engine/medicalCostCalculator'

describe('calculateMedicalCost', () => {
  const deductible = 150000
  const coinsurance = 20
  const outOfPocketMax = 600000

  describe('deductible calculations', () => {
    it('returns zero when there are no medical expenses', () => {
      expect(calculateMedicalCost(0, deductible, coinsurance, outOfPocketMax)).toBe(0)
    })

    it('charges the full expense below the deductible', () => {
      expect(calculateMedicalCost(50000, deductible, coinsurance, outOfPocketMax)).toBe(50000)
    })

    it('charges exactly the deductible when expenses equal it', () => {
      expect(calculateMedicalCost(150000, deductible, coinsurance, outOfPocketMax)).toBe(150000)
    })

    it('applies coinsurance only to expenses above the deductible', () => {
      expect(calculateMedicalCost(200000, deductible, coinsurance, outOfPocketMax)).toBe(160000)
    })

    it('handles a zero-dollar deductible', () => {
      expect(calculateMedicalCost(500000, 0, coinsurance, outOfPocketMax)).toBe(100000)
    })
  })

  describe('coinsurance calculations', () => {
    it('correctly calculates a standard coinsurance payment', () => {
      expect(calculateMedicalCost(500000, deductible, coinsurance, outOfPocketMax)).toBe(220000)
    })

    it('handles zero-percent coinsurance', () => {
      expect(calculateMedicalCost(500000, deductible, 0, outOfPocketMax)).toBe(150000)
    })

    it('handles one-hundred-percent coinsurance', () => {
      expect(calculateMedicalCost(500000, deductible, 100, outOfPocketMax)).toBe(500000)
    })

    it('handles fractional coinsurance percentages', () => {
      expect(calculateMedicalCost(100000, 0, 12.5, outOfPocketMax)).toBe(12500)
    })

    it('rounds fractional cents down when appropriate', () => {
      expect(calculateMedicalCost(1, 0, 20, outOfPocketMax)).toBe(0)
    })

    it('rounds fractional cents up when appropriate', () => {
      expect(calculateMedicalCost(3, 0, 20, outOfPocketMax)).toBe(1)
    })

    it('rounds a half-cent payment up to the nearest cent', () => {
      expect(calculateMedicalCost(1, 0, 50, outOfPocketMax)).toBe(1)
    })
  })

  describe('out-of-pocket maximum calculations', () => {
    it('returns the exact maximum at the spending threshold', () => {
      expect(calculateMedicalCost(2400000, deductible, coinsurance, outOfPocketMax)).toBe(600000)
    })

    it('caps medical costs above the out-of-pocket maximum', () => {
      expect(calculateMedicalCost(10000000, deductible, coinsurance, outOfPocketMax)).toBe(600000)
    })

    it('handles a zero-dollar out-of-pocket maximum', () => {
      expect(calculateMedicalCost(500000, 0, coinsurance, 0)).toBe(0)
    })

    it('handles a deductible equal to the out-of-pocket maximum', () => {
      expect(calculateMedicalCost(500000, 150000, coinsurance, 150000)).toBe(150000)
    })

    it('caps costs when coinsurance is one hundred percent', () => {
      expect(calculateMedicalCost(1000000, deductible, 100, outOfPocketMax)).toBe(600000)
    })
  })

  describe('calculation invariants', () => {
    const expenseLevels = [0, 1, 50000, 150000, 500000, 2400000, 10000000]

    it('never returns a negative medical cost', () => {
      for (const expenses of expenseLevels) {
        expect(
          calculateMedicalCost(expenses, deductible, coinsurance, outOfPocketMax),
        ).toBeGreaterThanOrEqual(0)
      }
    })

    it('never charges more than the total medical expenses', () => {
      for (const expenses of expenseLevels) {
        expect(
          calculateMedicalCost(expenses, deductible, coinsurance, outOfPocketMax),
        ).toBeLessThanOrEqual(expenses)
      }
    })

    it('never exceeds the out-of-pocket maximum', () => {
      for (const expenses of expenseLevels) {
        expect(
          calculateMedicalCost(expenses, deductible, coinsurance, outOfPocketMax),
        ).toBeLessThanOrEqual(outOfPocketMax)
      }
    })

    it('always returns an integer number of cents', () => {
      for (const expenses of expenseLevels) {
        const result = calculateMedicalCost(expenses, deductible, coinsurance, outOfPocketMax)

        expect(Number.isInteger(result)).toBe(true)
      }
    })

    it('never decreases patient costs as medical expenses increase', () => {
      let previousCost = 0

      for (const expenses of expenseLevels) {
        const currentCost = calculateMedicalCost(expenses, deductible, coinsurance, outOfPocketMax)

        expect(currentCost).toBeGreaterThanOrEqual(previousCost)

        previousCost = currentCost
      }
    })
  })
})
