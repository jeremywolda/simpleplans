import { expect, test } from '@playwright/test'

test.describe('Health Insurance 101', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/insurance-101')
  })

  test('renders the educational page', async ({ page }) => {
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'What the heck am I paying for?',
      }),
    ).toBeVisible()

    await expect(page.locator('#basics')).toBeVisible()
    await expect(page.locator('#coverage')).toBeVisible()
    await expect(page.locator('#glossary')).toBeVisible()
    await expect(page.locator('#faqs')).toBeVisible()
  })

  test('provides navigation to each educational section', async ({ page }) => {
    const navigation = page.getByRole('navigation', {
      name: 'Health Insurance 101 sections',
    })

    const sections = [
      { name: 'The Basics', id: 'basics' },
      { name: 'Coverage', id: 'coverage' },
      { name: 'Glossary', id: 'glossary' },
      { name: 'FAQs', id: 'faqs' },
    ]

    for (const section of sections) {
      const link = navigation.getByRole('link', {
        name: section.name,
        exact: true,
      })

      await expect(link).toHaveAttribute('href', `#${section.id}`)
      await link.click()

      await expect(page).toHaveURL(new RegExp(`/insurance-101#${section.id}$`))

      await expect(page.locator(`#${section.id}`)).toBeInViewport()
    }
  })

  test('expands and collapses an insurance concept', async ({ page }) => {
    const accordion = page.locator('#basics details').filter({
      has: page.locator('summary').filter({ hasText: 'Premiums' }),
    })

    const summary = accordion.locator('summary')

    await expect(accordion).toHaveJSProperty('open', false)

    await summary.click()

    await expect(accordion).toHaveJSProperty('open', true)

    await expect(
      accordion.getByText('Paying for the privilege of paying.', {
        exact: true,
      }),
    ).toBeVisible()

    await summary.click()

    await expect(accordion).toHaveJSProperty('open', false)
  })

  test('displays the correct medical cost example', async ({ page }) => {
    const example = page.getByRole('region', {
      name: 'Okay, but how does it all work together?',
    })

    await expect(example.getByText('You pay', { exact: true })).toBeVisible()

    await expect(example.getByText('Insurance pays', { exact: true })).toBeVisible()

    const results = example.locator('dl').filter({
      hasText: 'You pay',
    })

    await expect(results.getByText('$600', { exact: true })).toBeVisible()
    await expect(results.getByText('$400', { exact: true })).toBeVisible()
  })

  test('displays both primary coverage options', async ({ page }) => {
    const coverage = page.locator('#coverage')

    await expect(
      coverage.getByRole('heading', {
        name: 'Employer-sponsored insurance',
        exact: true,
      }),
    ).toBeVisible()

    await expect(
      coverage.getByRole('heading', {
        name: 'Marketplace insurance',
        exact: true,
      }),
    ).toBeVisible()
  })

  test('expands additional coverage information', async ({ page }) => {
    const accordion = page.locator('#coverage details').filter({
      has: page.locator('summary').filter({
        hasText: 'Individual vs. family coverage',
      }),
    })

    await accordion.locator('summary').click()

    await expect(accordion).toHaveJSProperty('open', true)

    await expect(
      accordion.getByText('More people. More math. Sorry.', {
        exact: true,
      }),
    ).toBeVisible()

    await expect(accordion.getByText(/^Embedded deductible:/)).toBeVisible()

    await expect(accordion.getByText(/^Aggregate deductible:/)).toBeVisible()
  })

  test('displays glossary entries before searching', async ({ page }) => {
    const glossary = page.locator('#glossary')
    const search = glossary.getByLabel('Search the dictionary')

    await expect(search).toBeVisible()
    await expect(search).toHaveValue('')

    await expect(glossary.getByRole('status')).toHaveText(/Showing \d+ of \d+ terms/)

    const results = glossary.getByRole('region', {
      name: 'Glossary search results',
    })

    expect(await results.locator('dt').count()).toBeGreaterThan(0)
  })

  test('filters glossary entries as the user types', async ({ page }) => {
    const glossary = page.locator('#glossary')
    const search = glossary.getByLabel('Search the dictionary')

    await search.fill('EOB')

    const results = glossary.getByRole('region', {
      name: 'Glossary search results',
    })

    await expect(
      results.getByText('Explanation of Benefits (EOB)', {
        exact: true,
      }),
    ).toBeVisible()

    await expect(results.locator('dt')).toHaveCount(1)

    await expect(glossary.getByRole('status')).toHaveText(/Showing 1 of \d+ terms/)
  })

  test('supports case-insensitive glossary searches', async ({ page }) => {
    const glossary = page.locator('#glossary')
    const search = glossary.getByLabel('Search the dictionary')

    await search.fill('eOb')

    await expect(
      glossary.getByText('Explanation of Benefits (EOB)', {
        exact: true,
      }),
    ).toBeVisible()

    await expect(glossary.getByRole('status')).toHaveText(/Showing 1 of \d+ terms/)
  })

  test('displays an empty state when no glossary terms match', async ({ page }) => {
    const glossary = page.locator('#glossary')
    const search = glossary.getByLabel('Search the dictionary')

    await search.fill('zzznomatchinginsurancewordzzz')

    await expect(
      glossary.getByRole('heading', {
        name: "Well, that's awkward.",
      }),
    ).toBeVisible()

    await expect(glossary.getByRole('status')).toHaveText(/Showing 0 of \d+ terms/)

    await expect(glossary.getByRole('button', { name: 'Show all terms' })).toBeVisible()
  })

  test('restores glossary entries after an unsuccessful search', async ({ page }) => {
    const glossary = page.locator('#glossary')
    const search = glossary.getByLabel('Search the dictionary')

    const initialCount = await glossary.locator('dt').count()

    await search.fill('zzznomatchinginsurancewordzzz')

    await glossary.getByRole('button', { name: 'Show all terms' }).click()

    await expect(search).toHaveValue('')
    await expect(glossary.locator('dt')).toHaveCount(initialCount)
  })

  test('expands and collapses a frequently asked question', async ({ page }) => {
    const accordion = page.locator('#faqs details').filter({
      has: page.locator('summary').filter({
        hasText: 'Once I meet my deductible, is everything free?',
      }),
    })

    const summary = accordion.locator('summary')

    await expect(accordion).toHaveJSProperty('open', false)

    await summary.click()

    await expect(accordion).toHaveJSProperty('open', true)

    await expect(accordion.getByText(/^Unfortunately, no\./)).toBeVisible()

    await summary.click()

    await expect(accordion).toHaveJSProperty('open', false)
  })

  test('renders authoritative source links', async ({ page }) => {
    const accordion = page.locator('#basics details').filter({
      has: page.locator('summary').filter({ hasText: 'Premiums' }),
    })

    await accordion.locator('summary').click()

    const source = accordion.getByRole('link', {
      name: /HealthCare\.gov: Premium/,
    })

    await expect(source).toBeVisible()

    await expect(source).toHaveAttribute('href', 'https://www.healthcare.gov/glossary/premium/')
  })

  test('supports keyboard interaction with accordions', async ({ page }) => {
    const accordion = page.locator('#basics details').filter({
      has: page.locator('summary').filter({ hasText: 'Premiums' }),
    })

    const summary = accordion.locator('summary')

    await summary.focus()
    await expect(summary).toBeFocused()

    await page.keyboard.press('Enter')

    await expect(accordion).toHaveJSProperty('open', true)

    await page.keyboard.press('Space')

    await expect(accordion).toHaveJSProperty('open', false)
  })

  test('supports keyboard interaction with glossary search', async ({ page }) => {
    const glossary = page.locator('#glossary')
    const search = glossary.getByLabel('Search the dictionary')

    await search.focus()
    await expect(search).toBeFocused()

    await page.keyboard.type('EOB')

    await expect(search).toHaveValue('EOB')

    await expect(
      glossary.getByText('Explanation of Benefits (EOB)', {
        exact: true,
      }),
    ).toBeVisible()
  })

  test('navigates to the calculator page', async ({ page }) => {
    const calculatorLink = page.getByRole('link', {
      name: /Let's crunch some numbers/,
    })

    await expect(calculatorLink).toHaveAttribute('href', '/calculator')

    await calculatorLink.click()

    await expect(page).toHaveURL(/\/calculator$/)
  })

  test('remains usable on a mobile viewport', async ({ page }) => {
    await page.setViewportSize({
      width: 375,
      height: 812,
    })

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'What the heck am I paying for?',
      }),
    ).toBeVisible()

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth
    })

    expect(hasHorizontalOverflow).toBe(false)

    const glossary = page.locator('#glossary')
    const search = glossary.getByLabel('Search the dictionary')

    await search.fill('EOB')

    await expect(
      glossary.getByText('Explanation of Benefits (EOB)', {
        exact: true,
      }),
    ).toBeVisible()
  })
})
