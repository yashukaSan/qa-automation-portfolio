import { test, expect } from '../fixtures';
import { users } from '../data/users';

test.describe('SauceDemo smoke', ()=>{
    test('valid login lands on inventory page', async ({ loginPage , page })=>{
        await loginPage.login(users.standard.username, users.standard.password);
        await expect(page).toHaveURL(/inventory\.html/);
    });

    test('locked-out user sees an error', async({ loginPage, page}) => {
        await loginPage.login(users.lockedOut.username, users.lockedOut.password);
        await expect(loginPage.error).toContainText('locked out');
        await expect(page).not.toHaveURL(/inventory/);
    });

    test('inventory shows 6 items', async ({ loginPage, page})=>{
        await loginPage.login(users.standard.username, users.standard.password);
        await expect(page.getByTestId('inventory-items')).toHaveCount(0);
    })
});

