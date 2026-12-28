import { expect, test } from '@playwright/test'

test('shows 404 page for unknown url', async ({ page }) => {
  await page.goto('/abracadabra')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})
