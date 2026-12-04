import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('homepage displays the hero section', async ({ page }) => {
  await expect(page).toHaveTitle(/SimplePlans/)

  await expect(
    page.getByRole('heading', {
      level: 1,
      name: "I'm just a kid, and health insurance is a nightmare.",
    }),
  ).toBeVisible()

  await expect(
    page.getByRole('img', {
      name: 'A cartoon skeleton nurse overwhelmed by medical bills and health insurance paperwork',
    }),
  ).toBeVisible()
})

test('homepage displays the brand statements', async ({ page }) => {
  const statements = page.getByRole('main').getByRole('listitem')

  await expect(statements).toHaveCount(3)

  await expect(statements.nth(0)).toContainText('No accounts.')
  await expect(statements.nth(1)).toContainText('No sales pitches.')
  await expect(statements.nth(2)).toContainText('No B.S.')
})

test('hero call to action navigates to the destination section', async ({ page }) => {
  await page.getByRole('link', { name: "Let's figure it out" }).click()

  await expect(page).toHaveURL(/#get-started$/)
  await expect(page.locator('#get-started')).toBeInViewport()
})

const destinations = [
  { name: 'Health Insurance 101', path: '/insurance-101' },
  { name: 'The Calculator', path: '/calculator' },
  { name: 'Common Scenarios', path: '/scenarios' },
]

for (const destination of destinations) {
  test(`destination card navigates to ${destination.path}`, async ({ page }) => {
    await page.getByRole('link', { name: destination.name, exact: true }).click()

    await expect(page).toHaveURL(destination.path)
  })
}

test('trust section displays educational disclaimer', async ({ page }) => {
  await expect(page.getByRole('heading', { name: "So, what's the catch?" })).toBeVisible()

  await expect(
    page.getByText('Educational information, not professional insurance advice.', {
      exact: false,
    }),
  ).toBeVisible()
})

test('trust section links to the about page', async ({ page }) => {
  await page.getByRole('link', { name: 'More about SimplePlans' }).click()

  await expect(page).toHaveURL('/about')
})

test('trust section links to the disclaimer page', async ({ page }) => {
  await page.getByRole('link', { name: 'Read our disclaimer.' }).click()

  await expect(page).toHaveURL('/disclaimer')
})

test('homepage fits a mobile viewport without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  )

  expect(hasHorizontalOverflow).toBe(false)

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})
