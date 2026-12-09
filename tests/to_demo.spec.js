// import { test, expect } from '@playwright/test';

// test('test todo App @sanity', async ({ page }) => {
//   await page.goto('https://todomvc.com/examples/react/dist/');
//   await expect(page.locator('h3')).toBeVisible();

//   await page.getByTestId('text-input').click();
//   await page.getByTestId('text-input').click();
//   await page.getByTestId('text-input').fill('Buy Grocery');
//   await page.getByTestId('text-input').press('Enter');
//   await page.getByTestId('text-input').fill('Go for walk');
//   await page.getByTestId('text-input').press('Enter');
//   await page.getByTestId('text-input').click();
//   await page.getByTestId('text-input').fill('Rest');
//   await page.getByTestId('text-input').press('Enter');
//   await page.getByTestId('text-input').fill('Play');
//   await page.getByTestId('text-input').press('Enter');
//   await page.getByText('Play').click();
//   await page.getByRole('listitem').filter({ hasText: 'Play' }).getByTestId('todo-item-toggle').check();
//   await page.getByRole('listitem').filter({ hasText: 'Buy Grocery' }).getByTestId('todo-item-toggle').check();
//   await page.getByRole('link', { name: 'Active' }).click();
//   await page.getByRole('link', { name: 'Completed' }).click();
//   await page.getByRole('link', { name: 'Active' }).click();

//   await expect(page.getByText('Rest')).toBeVisible();
//   await expect(page.getByTestId('todo-list')).toContainText('Go for walk');
//   await page.getByRole('button', { name: 'Clear completed' }).click();
//   await page.getByRole('link', { name: 'All' }).click();
//   await expect(page.locator('.todo-list li')).toHaveCount(2); //for pass test
//   //await expect(page.locator('.todo-list li')).toHaveCount(3); //for fail test
// });



import { test, expect } from '@playwright/test';

test('@const', async ({ page }) => {

  const name = 'Henry';
  console.log(name);
});

test('@let', async ({ page }) => {
  let score = 50;
  score = 100;
  console.log(score);
});

test('@const2', async ({ page }) => {   
  const user = { name: 'Henry', 
    age: 30 
  };
  console.log(user.age);
});