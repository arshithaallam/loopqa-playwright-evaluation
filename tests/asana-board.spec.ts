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

  await page.locator('input[type="text"]').fill(credentials.email);
  await page.locator('input[type="password"]').fill(credentials.password);

  await page.locator('button').click();
}
async function navigateToApplication(page: Page, appName: string) {
  await page.getByRole('button', { name: new RegExp(appName, 'i') }).click();
}

for (const testCase of testCases) {
  test(`Verify ${testCase.task} in ${testCase.app}`, async ({ page }) => {

    await login(page);

    await navigateToApplication(page, testCase.app);

    const columnSection = page.locator('div').filter({
  hasText: testCase.column,
}).first();

const taskCard = columnSection.locator('div').filter({
  hasText: testCase.task,
}).first();

    

    for (const tag of testCase.tags) {
      await expect(taskCard).toContainText(tag);
    }
  });
}