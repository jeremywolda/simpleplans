import { describe, expect, it } from 'vitest'
import { parseCoinsuranceInput, parseMoneyInput } from '../utils/parseCalculatorInput'

describe('parseMoneyInput', () => {
  describe('valid monetary inputs', () => {
    it.each([
      ['0', 0],
      ['0.00', 0],
      ['0.01', 1],
      ['0.29', 29],
      ['0.57', 57],
      ['1.005'.slice(0, 4), 100],
      ['1', 100],
      ['500', 50000],
      ['303.40', 30340],
      ['12.5', 1250],
      ['12.05', 1205],
      ['.50', 50],
      ['.5', 50],
      ['500.', 50000],
      ['0005.25', 525],
      ['1,000', 100000],
      ['1,500.25', 150025],
      ['1,000,000.99', 100000099],
      [' 500 ', 50000],
      ['\t303.40\n', 30340],
    ])('converts "%s" into %i cents', (input, expected) => {
      expect(parseMoneyInput(input)).toEqual({
        success: true,
        value: expected,
      })
    })
  })

  describe('required monetary inputs', () => {
    it.each(['', ' ', '\t', '\n'])('rejects an empty or whitespace-only input', (input) => {
      expect(parseMoneyInput(input)).toEqual({
        success: false,
        error: 'Enter a dollar amount.',
      })
    })
  })

  describe('invalid monetary inputs', () => {
    it.each([
      '-500',
      '-0',
      '+500',
      'abc',
      '500abc',
      '12.345',
      '0.001',
      '1.005',
      '1.2.3',
      '.',
      ',',
      '1,50',
      '12,34',
      '1,0000',
      '1,,000',
      '1,000,00',
      '1000,000',
      '1 000',
      '$500',
      '500$',
      '1e3',
      '0x10',
      'Infinity',
      'NaN',
    ])('rejects "%s"', (input) => {
      expect(parseMoneyInput(input)).toEqual({
        success: false,
        error: 'Enter a valid dollar amount with no more than two decimal places.',
      })
    })
  })

  describe('safe integer boundaries', () => {
    it('accepts the maximum supported monetary amount', () => {
      expect(parseMoneyInput('90071992547409.91')).toEqual({
        success: true,
        value: Number.MAX_SAFE_INTEGER,
      })
    })

    it('accepts the maximum amount with thousands separators', () => {
      expect(parseMoneyInput('90,071,992,547,409.91')).toEqual({
        success: true,
        value: Number.MAX_SAFE_INTEGER,
      })
    })

    it('accepts one cent below the maximum', () => {
      expect(parseMoneyInput('90071992547409.90')).toEqual({
        success: true,
        value: Number.MAX_SAFE_INTEGER - 1,
      })
    })

    it.each(['90071992547409.92', '90071992547410', '999999999999999999999999999999'])(
      'rejects amounts above the safe integer limit: "%s"',
      (input) => {
        expect(parseMoneyInput(input)).toEqual({
          success: false,
          error: 'The amount exceeds the supported monetary range.',
        })
      },
    )
  })
})

describe('parseCoinsuranceInput', () => {
  describe('valid percentages', () => {
    it.each([
      ['0', 0],
      ['0.00', 0],
      ['20', 20],
      ['100', 100],
      ['100.00', 100],
      ['14.5', 14.5],
      ['12.345', 12.345],
      ['.5', 0.5],
      ['.05', 0.05],
      ['20.', 20],
      ['020', 20],
      ['99.99', 99.99],
      ['0.0000001', 0.0000001],
      [' 20 ', 20],
    ])('converts "%s" into %s percent', (input, expected) => {
      expect(parseCoinsuranceInput(input)).toEqual({
        success: true,
        value: expected,
      })
    })
  })

  describe('required percentage inputs', () => {
    it.each(['', ' ', '\t', '\n'])('rejects an empty or whitespace-only input', (input) => {
      expect(parseCoinsuranceInput(input)).toEqual({
        success: false,
        error: 'Enter a coinsurance percentage.',
      })
    })
  })

  describe('invalid percentages', () => {
    it.each([
      '-1',
      '-0',
      '+20',
      '101',
      '100.01',
      '100.00000000000000001',
      '200',
      '999999999999999999999999',
      '20%',
      'abc',
      '20abc',
      '1.2.3',
      '.',
      '1e1',
      '0x10',
      'Infinity',
      'NaN',
      '1,000',
    ])('rejects "%s"', (input) => {
      expect(parseCoinsuranceInput(input)).toEqual({
        success: false,
        error: 'Enter a valid percentage between 0 and 100.',
      })
    })

    it('rejects a nonzero percentage that underflows to zero', () => {
      const input = `0.${'0'.repeat(400)}1`

      expect(parseCoinsuranceInput(input)).toEqual({
        success: false,
        error: 'The percentage is too small to represent accurately.',
      })
    })
  })
})
