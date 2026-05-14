import { test, expect, Page } from '@playwright/test';

const credentials = {
  email: 'admin',
  password: 'password123',
};

const testCases = [
  {
    app: 'Web Application',
    column: 'To Do',
    task: 'Implement user authentication',
    tags: ['Feature', 'High Priority'],
  },
  {
    app: 'Web Application',
    column: 'To Do',
    task: 'Fix navigation bug',
    tags: ['Bug'],
  },
  {
    app: 'Web Application',
    column: 'In Progress',
    task: 'Design system updates',
    tags: ['Design'],
  },
  {
    app: 'Mobile Application',
    column: 'To Do',
    task: 'Push notification system',
    tags: ['Feature'],
  },
  {
    app: 'Mobile Application',
    column: 'In Progress',
    task: 'Offline mode',
    tags: ['Feature', 'High Priority'],
  },
  {
    app: 'Mobile Application',
    column: 'Done',
    task: 'App icon design',
    tags: ['Design'],
  },
];

async function login(page: Page) {
  await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');

  await page.getByLabel(/email/i).fill(credentials.email);
  await page.getByLabel(/password/i).fill(credentials.password);
  await page.getByRole('button', { name: /login|log in|sign in/i }).click();

  await expect(page.getByText('Web Application')).toBeVisible();
}

async function navigateToApplication(page: Page, appName: string) {
  await page.getByText(appName, { exact: true }).click();
}

for (const testCase of testCases) {
  test(`Verify ${testCase.task} in ${testCase.app}`, async ({ page }) => {
    await login(page);
    await navigateToApplication(page, testCase.app);

    const taskCard = page
      .locator('div')
      .filter({ hasText: testCase.column })
      .filter({ hasText: testCase.task });

    await expect(taskCard).toBeVisible();
    await expect(taskCard).toContainText(testCase.task);

    for (const tag of testCase.tags) {
      await expect(taskCard).toContainText(tag);
    }
  });
}