/**
 * Represents the result of parsing a calculator input.
 *
 * A successful result contains a normalized value.
 * An unsuccessful result contains a descriptive error.
 */
export type InputParseResult = { success: true; value: number } | { success: false; error: string }

const MAX_SAFE_CENTS = BigInt(Number.MAX_SAFE_INTEGER)

const MONEY_PATTERN = /^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{0,2})?|\.\d{1,2})$/

const PERCENTAGE_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/

/**
 * Converts a user-entered dollar amount into integer cents.
 *
 * Supports:
 * - Whole dollar amounts
 * - Up to two decimal places
 * - Properly grouped thousands separators
 * - Leading and trailing whitespace
 * - Decimal shorthand such as .50 and 500.
 *
 * Uses BigInt arithmetic to avoid floating-point
 * inaccuracies during monetary conversion.
 */
export function parseMoneyInput(input: string): InputParseResult {
  const trimmedInput = input.trim()

  if (trimmedInput.length === 0) {
    return {
      success: false,
      error: 'Enter a dollar amount.',
    }
  }

  if (!MONEY_PATTERN.test(trimmedInput)) {
    return {
      success: false,
      error: 'Enter a valid dollar amount with no more than two decimal places.',
    }
  }

  const normalizedInput = trimmedInput.replace(/,/g, '')

  const [whole = '', fractional = ''] = normalizedInput.split('.')

  const dollars = BigInt(whole || '0')
  const cents = BigInt(fractional.padEnd(2, '0'))

  const totalCents = dollars * 100n + cents

  if (totalCents > MAX_SAFE_CENTS) {
    return {
      success: false,
      error: 'The amount exceeds the supported monetary range.',
    }
  }

  return {
    success: true,
    value: Number(totalCents),
  }
}

/**
 * Converts a user-entered coinsurance percentage
 * into a number between 0 and 100.
 *
 * The percentage represents the patient's share
 * of eligible medical expenses.
 */
export function parseCoinsuranceInput(input: string): InputParseResult {
  const trimmedInput = input.trim()

  if (trimmedInput.length === 0) {
    return {
      success: false,
      error: 'Enter a coinsurance percentage.',
    }
  }

  if (!PERCENTAGE_PATTERN.test(trimmedInput)) {
    return {
      success: false,
      error: 'Enter a valid percentage between 0 and 100.',
    }
  }

  const [whole = '', fractional = ''] = trimmedInput.split('.')

  const wholePercentage = BigInt(whole || '0')

  if (wholePercentage > 100n || (wholePercentage === 100n && /[1-9]/.test(fractional))) {
    return {
      success: false,
      error: 'Enter a valid percentage between 0 and 100.',
    }
  }

  const percentage = Number(trimmedInput)

  if (percentage === 0 && /[1-9]/.test(trimmedInput)) {
    return {
      success: false,
      error: 'The percentage is too small to represent accurately.',
    }
  }

  return {
    success: true,
    value: percentage,
  }
}
