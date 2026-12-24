import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const standardPlan = {
  name: 'Standard PPO',
  premium: '214.44',
  paymentFrequency: 'biweekly',
  individualDeductible: '1100',
  individualOutOfPocketMax: '6250',
  familyDeductible: '2200',
  familyOutOfPocketMax: '12500',
  coinsurance: '20',
}

const premierPlan = {
  name: 'Premier PPO',
  premium: '303.40',
  paymentFrequency: 'biweekly',
  individualDeductible: '850',
  individualOutOfPocketMax: '3900',
  familyDeductible: '1700',
  familyOutOfPocketMax: '7800',
  coinsurance: '20',
}

type PlanValues = typeof standardPlan

function getPlan(page: Page, identifier: 'A' | 'B') {
  return page.getByRole('group', {
    name: `Plan ${identifier}`,
    exact: true,
  })
}

function getResults(page: Page) {
  return page.getByRole('group', {
    name: 'Your calculator results',
    exact: true,
  })
}

function getErrorSummary(page: Page) {
  return page.getByRole('region', {
    name: 'Calculator validation errors',
  })
}

async function selectRadioOption(page: Page, name: string | RegExp) {
  const radio = page.getByRole('radio', { name })

  const label = page.locator('label').filter({
    has: radio,
  })

  await label.click()
  await expect(radio).toBeChecked()
}

async function selectComparisonMode(page: Page) {
  await selectRadioOption(page, 'Compare two plans')
}

async function selectFamilyCoverage(page: Page) {
  await selectRadioOption(page, /^Family$/i)
}

async function fillPlan(
  page: Page,
  identifier: 'A' | 'B',
  values: PlanValues = standardPlan,
  familyCoverage = false,
) {
  const plan = getPlan(page, identifier)

  await plan.getByLabel(/plan name/i).fill(values.name)

  await plan.getByLabel(/^premium/i).fill(values.premium)

  await plan.getByLabel(/payment frequency/i).selectOption(values.paymentFrequency)

  await plan.getByLabel(/individual deductible/i).fill(values.individualDeductible)

  await plan.getByLabel(/individual out-of-pocket maximum/i).fill(values.individualOutOfPocketMax)

  await plan.getByLabel(/coinsurance/i).fill(values.coinsurance)

  if (familyCoverage) {
    await plan.getByLabel(/family deductible/i).fill(values.familyDeductible)

    await plan.getByLabel(/family out-of-pocket maximum/i).fill(values.familyOutOfPocketMax)
  }
}

async function submitCalculator(page: Page) {
  await page
    .getByRole('button', {
      name: 'Crunch the numbers',
      exact: true,
    })
    .click()
}

test.describe('Calculator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/calculator')
  })

  test.describe('Initial rendering', () => {
    test('renders the calculator page and primary controls', async ({ page }) => {
      await expect(page).toHaveTitle(/SimplePlans/)

      await expect(
        page.getByRole('heading', {
          level: 1,
          name: 'How much is this actually going to cost me?',
        }),
      ).toBeVisible()

      await expect(
        page.getByRole('heading', {
          name: "Alright, let's talk numbers.",
        }),
      ).toBeVisible()

      await expect(
        page.getByRole('button', {
          name: 'Crunch the numbers',
        }),
      ).toBeVisible()

      await expect(
        page.getByRole('button', {
          name: 'Start over',
          exact: true,
        }),
      ).toBeVisible()

      const educationLink = page.getByRole('link', {
        name: 'Health Insurance 101 (opens in a new tab)',
      })

      await expect(educationLink).toHaveAttribute('href', '/insurance-101')

      await expect(educationLink).toHaveAttribute('target', '_blank')
    })

    test('starts with empty individual single-plan inputs', async ({ page }) => {
      await expect(
        page.getByRole('radio', {
          name: 'Model one plan',
        }),
      ).toBeChecked()

      await expect(
        page.getByRole('radio', {
          name: /individual/i,
        }),
      ).toBeChecked()

      const plan = getPlan(page, 'A')

      await expect(plan).toBeVisible()

      await expect(plan.getByLabel(/^premium/i)).toHaveValue('')

      await expect(plan.getByLabel(/payment frequency/i)).toHaveValue('monthly')

      await expect(getPlan(page, 'B')).toHaveCount(0)

      await expect(plan.getByLabel(/family deductible/i)).toHaveCount(0)

      await expect(
        page.getByRole('radio', {
          name: 'One person',
        }),
      ).toHaveCount(0)

      await expect(getResults(page)).toHaveCount(0)
      await expect(getErrorSummary(page)).toHaveCount(0)
    })
  })

  test.describe('Single-plan calculations', () => {
    test('calculates annual premiums and applicable limits', async ({ page }) => {
      await fillPlan(page, 'A')
      await submitCalculator(page)

      const results = getResults(page)

      await expect(results).toBeVisible()

      await expect(
        results.getByRole('heading', {
          name: 'The financial damage.',
        }),
      ).toBeVisible()

      await expect(
        results.getByRole('heading', {
          name: /Plan A.*Standard PPO/,
        }),
      ).toBeVisible()

      await expect(
        results
          .getByText('$5,575.44', {
            exact: true,
          })
          .first(),
      ).toBeVisible()

      await expect(
        results.getByText('$1,100.00', {
          exact: true,
        }),
      ).toBeVisible()

      await expect(
        results.getByText('$6,250.00', {
          exact: true,
        }),
      ).toBeVisible()

      await expect(
        results.getByText('$11,825.44', {
          exact: true,
        }),
      ).toBeVisible()

      await expect(
        results.getByText('20%', {
          exact: true,
        }),
      ).toBeVisible()
    })

    test('supports an unnamed insurance plan', async ({ page }) => {
      await fillPlan(page, 'A', {
        ...standardPlan,
        name: '',
      })

      await submitCalculator(page)

      await expect(getResults(page)).toBeVisible()

      await expect(
        getResults(page).getByRole('heading', {
          name: /^Plan A/,
        }),
      ).toBeVisible()

      await expect(getErrorSummary(page)).toHaveCount(0)
    })

    test('accepts valid zero-cost insurance inputs', async ({ page }) => {
      await fillPlan(page, 'A', {
        ...standardPlan,
        name: 'Zero-cost plan',
        premium: '0',
        individualDeductible: '0',
        individualOutOfPocketMax: '0',
        coinsurance: '0',
      })

      await submitCalculator(page)

      const results = getResults(page)

      await expect(results).toBeVisible()

      await expect(
        results
          .getByText('$0.00', {
            exact: true,
          })
          .first(),
      ).toBeVisible()

      await expect(getErrorSummary(page)).toHaveCount(0)

      await expect(results).not.toContainText('NaN')
      await expect(results).not.toContainText('Infinity')
    })
  })

  test.describe('Plan comparisons', () => {
    test('compares two plans and identifies the lower estimated cost', async ({ page }) => {
      await selectComparisonMode(page)

      await fillPlan(page, 'A', standardPlan)
      await fillPlan(page, 'B', premierPlan)

      await submitCalculator(page)

      const results = getResults(page)

      await expect(
        results.getByRole('heading', {
          name: /Plan A.*Standard PPO/,
        }),
      ).toBeVisible()

      await expect(
        results.getByRole('heading', {
          name: /Plan B.*Premier PPO/,
        }),
      ).toBeVisible()

      await expect(
        results.getByRole('heading', {
          name: 'How do they stack up?',
        }),
      ).toBeVisible()

      await expect(
        results.getByText('$2,312.96', {
          exact: true,
        }),
      ).toBeVisible()

      await expect(
        results.getByText(/Plan A.*Standard PPO.*lower estimated annual cost/i),
      ).toBeVisible()
    })

    test('communicates equal estimated costs for equivalent plans', async ({ page }) => {
      await selectComparisonMode(page)

      await fillPlan(page, 'A', standardPlan)

      await fillPlan(page, 'B', {
        ...standardPlan,
        name: 'Equivalent PPO',
      })

      await submitCalculator(page)

      await expect(
        getResults(page).getByText(/Both plans have the same estimated annual cost/),
      ).toBeVisible()
    })
  })

  test.describe('Family coverage', () => {
    test('reveals family inputs and expense scope controls', async ({ page }) => {
      await selectFamilyCoverage(page)

      const plan = getPlan(page, 'A')

      await expect(plan.getByLabel(/family deductible/i)).toBeVisible()

      await expect(plan.getByLabel(/family out-of-pocket maximum/i)).toBeVisible()

      await expect(
        page.getByRole('radio', {
          name: 'One person',
        }),
      ).toBeChecked()

      await expect(
        page.getByText('The whole family', {
          exact: true,
        }),
      ).toBeVisible()
    })

    test('uses family limits for combined family expenses', async ({ page }) => {
      await selectFamilyCoverage(page)

      await selectRadioOption(page, 'The whole family')

      await fillPlan(page, 'A', standardPlan, true)
      await submitCalculator(page)

      const results = getResults(page)

      await expect(
        results.getByText('Family coverage', {
          exact: true,
        }),
      ).toBeVisible()

      await expect(
        results.getByText('Combined family expenses', {
          exact: true,
        }),
      ).toBeVisible()

      await expect(
        results.getByText('$2,200.00', {
          exact: true,
        }),
      ).toBeVisible()

      await expect(
        results.getByText('$12,500.00', {
          exact: true,
        }),
      ).toBeVisible()

      await expect(
        results.getByText('$18,075.44', {
          exact: true,
        }),
      ).toBeVisible()
    })

    test('uses individual limits when modeling one person on family coverage', async ({ page }) => {
      await selectFamilyCoverage(page)

      await selectRadioOption(page, 'One person')

      await fillPlan(page, 'A', standardPlan, true)
      await submitCalculator(page)

      const results = getResults(page)

      await expect(
        results.getByText('Family coverage', {
          exact: true,
        }),
      ).toBeVisible()

      await expect(
        results.getByText('$1,100.00', {
          exact: true,
        }),
      ).toBeVisible()

      await expect(
        results.getByText('$6,250.00', {
          exact: true,
        }),
      ).toBeVisible()

      await expect(
        results.getByText('$11,825.44', {
          exact: true,
        }),
      ).toBeVisible()

      await expect(
        results.getByText('$12,500.00', {
          exact: true,
        }),
      ).toHaveCount(0)
    })
  })

  test.describe('Validation', () => {
    test('rejects an empty calculator submission', async ({ page }) => {
      await submitCalculator(page)

      await expect(getErrorSummary(page)).toBeVisible()

      await expect(getErrorSummary(page).getByText("Something doesn't add up.")).toBeVisible()

      await expect(getPlan(page, 'A').getByLabel(/^premium/i)).toHaveAttribute(
        'aria-invalid',
        'true',
      )

      await expect(getResults(page)).toHaveCount(0)
    })

    test('rejects a deductible greater than the out-of-pocket maximum', async ({ page }) => {
      await fillPlan(page, 'A', {
        ...standardPlan,
        individualDeductible: '7000',
      })

      await submitCalculator(page)

      await expect(
        getErrorSummary(page).getByText(/The deductible cannot exceed the out-of-pocket maximum/),
      ).toBeVisible()

      await expect(getPlan(page, 'A').getByLabel(/individual deductible/i)).toHaveAttribute(
        'aria-invalid',
        'true',
      )

      await expect(getResults(page)).toHaveCount(0)
    })

    test('allows users to correct invalid information and resubmit', async ({ page }) => {
      await fillPlan(page, 'A', {
        ...standardPlan,
        coinsurance: '120',
      })

      await submitCalculator(page)

      await expect(getErrorSummary(page)).toBeVisible()

      const coinsurance = getPlan(page, 'A').getByLabel(/coinsurance/i)

      await expect(coinsurance).toHaveAttribute('aria-invalid', 'true')

      await coinsurance.fill('20')

      await submitCalculator(page)

      await expect(getErrorSummary(page)).toHaveCount(0)
      await expect(getResults(page)).toBeVisible()
    })
  })

  test.describe('State management', () => {
    test('preserves Plan B inputs when switching calculator modes', async ({ page }) => {
      await selectComparisonMode(page)

      await fillPlan(page, 'A', standardPlan)
      await fillPlan(page, 'B', premierPlan)

      await selectRadioOption(page, 'Model one plan')

      await expect(getPlan(page, 'B')).toHaveCount(0)

      await expect(getPlan(page, 'A').getByLabel(/^premium/i)).toHaveValue('214.44')

      await selectComparisonMode(page)

      await expect(getPlan(page, 'B').getByLabel(/^premium/i)).toHaveValue('303.40')

      await expect(getPlan(page, 'B').getByLabel(/plan name/i)).toHaveValue('Premier PPO')
    })

    test('preserves family inputs when switching coverage types', async ({ page }) => {
      await selectFamilyCoverage(page)

      await fillPlan(page, 'A', standardPlan, true)

      await selectRadioOption(page, 'The whole family')
      await selectRadioOption(page, /^Individual$/i)

      await expect(getPlan(page, 'A').getByLabel(/family deductible/i)).toHaveCount(0)

      await selectFamilyCoverage(page)

      await expect(getPlan(page, 'A').getByLabel(/family deductible/i)).toHaveValue('2200')

      await expect(getPlan(page, 'A').getByLabel(/family out-of-pocket maximum/i)).toHaveValue(
        '12500',
      )

      await expect(
        page.getByRole('radio', {
          name: 'One person',
          exact: true,
        }),
      ).toBeChecked()
    })

    test('invalidates stale results when plan information changes', async ({ page }) => {
      await fillPlan(page, 'A')
      await submitCalculator(page)

      await expect(getResults(page)).toBeVisible()

      await getPlan(page, 'A')
        .getByLabel(/^premium/i)
        .fill('200')

      await expect(getResults(page)).toHaveCount(0)

      await submitCalculator(page)

      await expect(
        getResults(page)
          .getByText('$5,200.00', {
            exact: true,
          })
          .first(),
      ).toBeVisible()
    })

    test('does not retain entered plan information after a page reload', async ({ page }) => {
      await fillPlan(page, 'A')
      await submitCalculator(page)

      await expect(getResults(page)).toBeVisible()

      await page.reload()

      await expect(getPlan(page, 'A').getByLabel(/^premium/i)).toHaveValue('')

      await expect(getPlan(page, 'A').getByLabel(/plan name/i)).toHaveValue('')

      await expect(getResults(page)).toHaveCount(0)
    })
  })

  test.describe('Reset functionality', () => {
    test('preserves inputs and results when reset is canceled', async ({ page }) => {
      await fillPlan(page, 'A')
      await submitCalculator(page)

      await page
        .getByRole('button', {
          name: 'Start over',
          exact: true,
        })
        .click()

      await expect(
        page.getByRole('heading', {
          name: 'Back to square one?',
        }),
      ).toBeVisible()

      await page
        .getByRole('button', {
          name: 'Keep my numbers',
        })
        .click()

      await expect(getPlan(page, 'A').getByLabel(/^premium/i)).toHaveValue('214.44')

      await expect(getResults(page)).toBeVisible()

      await expect(
        page.getByRole('button', {
          name: 'Start over',
          exact: true,
        }),
      ).toBeFocused()
    })

    test('restores all initial defaults when reset is confirmed', async ({ page }) => {
      await selectComparisonMode(page)
      await selectFamilyCoverage(page)

      await selectRadioOption(page, 'The whole family')

      await fillPlan(page, 'A', standardPlan, true)
      await fillPlan(page, 'B', premierPlan, true)

      await submitCalculator(page)

      await expect(getResults(page)).toBeVisible()

      await page
        .getByRole('button', {
          name: 'Start over',
          exact: true,
        })
        .click()

      await page
        .getByRole('button', {
          name: 'Yes, start over',
        })
        .click()

      await expect(
        page.getByRole('radio', {
          name: 'Model one plan',
        }),
      ).toBeChecked()

      await expect(
        page.getByRole('radio', {
          name: /individual/i,
        }),
      ).toBeChecked()

      await expect(getPlan(page, 'A').getByLabel(/^premium/i)).toHaveValue('')

      await expect(getPlan(page, 'A').getByLabel(/payment frequency/i)).toHaveValue('monthly')

      await expect(getPlan(page, 'B')).toHaveCount(0)
      await expect(getResults(page)).toHaveCount(0)
      await expect(getErrorSummary(page)).toHaveCount(0)

      await expect(
        page.getByRole('heading', {
          name: "Alright, let's talk numbers.",
        }),
      ).toBeFocused()

      await selectComparisonMode(page)

      await expect(getPlan(page, 'B').getByLabel(/^premium/i)).toHaveValue('')
    })

    test('clears validation errors when reset is confirmed', async ({ page }) => {
      await submitCalculator(page)

      await expect(getErrorSummary(page)).toBeVisible()

      await page
        .getByRole('button', {
          name: 'Start over',
          exact: true,
        })
        .click()

      await page
        .getByRole('button', {
          name: 'Yes, start over',
        })
        .click()

      await expect(getErrorSummary(page)).toHaveCount(0)

      await expect(getPlan(page, 'A').getByLabel(/^premium/i)).not.toHaveAttribute(
        'aria-invalid',
        'true',
      )
    })
  })

  test.describe('Keyboard accessibility', () => {
    test('focuses validation errors and supports keyboard error navigation', async ({ page }) => {
      await submitCalculator(page)

      const summary = page.getByRole('group', {
        name: "Something doesn't add up. Review your validation errors.",
      })

      await expect(summary).toBeFocused()

      const premiumLink = getErrorSummary(page).getByRole('link', {
        name: /Plan A.*Premium/i,
      })

      await premiumLink.focus()
      await page.keyboard.press('Enter')

      await expect(getPlan(page, 'A').getByLabel(/^premium/i)).toBeFocused()
    })

    test('focuses successful results and supports Escape-key reset cancellation', async ({
      page,
    }) => {
      await fillPlan(page, 'A')
      await submitCalculator(page)

      await expect(getResults(page)).toBeFocused()

      const resetButton = page.getByRole('button', {
        name: 'Start over',
        exact: true,
      })

      await resetButton.focus()
      await page.keyboard.press('Enter')

      await expect(
        page.getByRole('group', {
          name: 'Back to square one?',
        }),
      ).toBeFocused()

      await page.keyboard.press('Escape')

      await expect(
        page.getByRole('heading', {
          name: 'Back to square one?',
        }),
      ).toHaveCount(0)

      await expect(resetButton).toBeFocused()
      await expect(getResults(page)).toBeVisible()
    })
  })

  test.describe('Mobile usability', () => {
    test('fits a mobile viewport without horizontal overflow', async ({ page }) => {
      await page.setViewportSize({
        width: 375,
        height: 812,
      })

      await expect(
        page.getByRole('heading', {
          level: 1,
        }),
      ).toBeVisible()

      const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      )

      expect(hasHorizontalOverflow).toBe(false)
    })

    test('supports family plan comparisons on a mobile viewport', async ({ page }) => {
      await page.setViewportSize({
        width: 375,
        height: 812,
      })

      await selectComparisonMode(page)
      await selectFamilyCoverage(page)

      await selectRadioOption(page, 'The whole family')

      await fillPlan(page, 'A', standardPlan, true)
      await fillPlan(page, 'B', premierPlan, true)

      await submitCalculator(page)

      const results = getResults(page)

      await expect(results).toBeVisible()

      await expect(
        results.getByText('$18,075.44', {
          exact: true,
        }),
      ).toBeVisible()

      await expect(
        results.getByText('$15,688.40', {
          exact: true,
        }),
      ).toBeVisible()

      const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      )

      expect(hasHorizontalOverflow).toBe(false)
    })
  })
})
