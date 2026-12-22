import { describe, expect, it } from 'vitest'
import { calculateMedicalCost } from '../engine/medicalCostCalculator'

describe('medical cost calculation precision', () => {
  const outOfPocketMax = 600000

  describe('exact decimal rounding', () => {
    it('correctly rounds 14.5 percent of one dollar', () => {
      expect(calculateMedicalCost(100, 0, 14.5, outOfPocketMax)).toBe(15)
    })

    it('correctly rounds 28.5 percent of one dollar', () => {
      expect(calculateMedicalCost(100, 0, 28.5, outOfPocketMax)).toBe(29)
    })

    it('correctly rounds 29 percent of fifty cents', () => {
      expect(calculateMedicalCost(50, 0, 29, outOfPocketMax)).toBe(15)
    })

    it('rounds amounts immediately below a half-cent down', () => {
      expect(calculateMedicalCost(100, 0, 14.49, outOfPocketMax)).toBe(14)
    })

    it('rounds amounts immediately above a half-cent up', () => {
      expect(calculateMedicalCost(100, 0, 14.51, outOfPocketMax)).toBe(15)
    })

    it('correctly rounds fractional coinsurance after the deductible', () => {
      expect(calculateMedicalCost(150100, 150000, 14.5, outOfPocketMax)).toBe(150015)
    })

    it('supports percentages with multiple decimal places', () => {
      expect(calculateMedicalCost(10000, 0, 12.345, outOfPocketMax)).toBe(1235)
    })

    it('supports very small percentages expressed in scientific notation', () => {
      expect(calculateMedicalCost(500000000, 0, 1e-7, outOfPocketMax)).toBe(1)
    })
  })

  describe('safe integer boundaries', () => {
    const maximum = Number.MAX_SAFE_INTEGER

    it('preserves the maximum safe integer at one hundred percent coinsurance', () => {
      expect(calculateMedicalCost(maximum, 0, 100, maximum)).toBe(maximum)
    })

    it('correctly rounds fifty percent of the maximum safe integer', () => {
      expect(calculateMedicalCost(maximum, 0, 50, maximum)).toBe(4503599627370496)
    })

    it('correctly calculates twenty percent of the maximum safe integer', () => {
      expect(calculateMedicalCost(maximum, 0, 20, maximum)).toBe(1801439850948198)
    })

    it('correctly rounds a value near the maximum safe integer', () => {
      expect(calculateMedicalCost(maximum - 1, 0, 50, maximum)).toBe(4503599627370495)
    })

    it('correctly combines deductible and coinsurance payments', () => {
      expect(calculateMedicalCost(maximum, 1, 50, maximum)).toBe(4503599627370496)
    })

    it('continues to enforce the out-of-pocket maximum at extreme expenses', () => {
      expect(calculateMedicalCost(maximum, 150000, 20, outOfPocketMax)).toBe(outOfPocketMax)
    })

    it('returns a safe integer for large valid monetary inputs', () => {
      const result = calculateMedicalCost(maximum, 150000, 33.33, maximum)

      expect(Number.isSafeInteger(result)).toBe(true)
      expect(result).toBeLessThanOrEqual(maximum)
      expect(result).toBeGreaterThanOrEqual(0)
    })
  })
})
