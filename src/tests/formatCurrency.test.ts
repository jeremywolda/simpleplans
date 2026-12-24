import { describe, expect, it } from 'vitest'
import { formatCurrency } from '../utils/formatCurrency'

describe('formatCurrency', () => {
  it.each([
    [0, '$0.00'],
    [1, '$0.01'],
    [5, '$0.05'],
    [10, '$0.10'],
    [99, '$0.99'],
    [100, '$1.00'],
    [101, '$1.01'],
    [105, '$1.05'],
    [21_444, '$214.44'],
    [557_544, '$5,575.44'],
    [788_840, '$7,888.40'],
    [1_182_544, '$11,825.44'],
    [10_000_000, '$100,000.00'],
    [-1, '-$0.01'],
    [-12_345, '-$123.45'],
    [Number.MAX_SAFE_INTEGER, '$90,071,992,547,409.91'],
    [-Number.MAX_SAFE_INTEGER, '-$90,071,992,547,409.91'],
  ])('formats %s cents as %s', (cents, expected) => {
    expect(formatCurrency(cents)).toBe(expected)
  })
})
