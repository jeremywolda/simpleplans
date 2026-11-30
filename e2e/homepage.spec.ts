import { test, expect } from '@playwright/test'

test('homepage loads successfully', async ({ page }) => {
  await page.goto('/')

  await expect(page).toHaveTitle(/SimplePlans/)

  await expect(page.getByRole('heading', { name: 'Homepage', exact: true })).toBeVisible()
})
