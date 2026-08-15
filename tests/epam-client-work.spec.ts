import { expect, test } from '@playwright/test';

test('navigate from Services to Client Work and verify the page text', async ({ page }) => {
  await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });

  const servicesLink = page.locator('header a[href="/services"]').first();
  await servicesLink.scrollIntoViewIfNeeded();
  await servicesLink.click({ force: true });

  await expect(page).toHaveURL(/\/services(?:\/?|#.*)?$/);

  const exploreClientWorkLink = page.getByRole('link', { name: /Explore Our Client Work/i }).first();
  await expect(exploreClientWorkLink).toBeVisible();
  await exploreClientWorkLink.click();

  await expect(page).toHaveURL(/\/services\/client-work(?:\/?|#.*)?$/);
  await expect(page.getByText('Client Work', { exact: false })).toBeVisible();
});
