import { test, expect } from '../fixtures';
import { users } from '../data/users';

test.describe('Authenticatoion', ()=>{
    test.beforeEach(async ({loginPage})=>{ await loginPage.goto(); });

    test('valid login', {tag:[ '@smoke' ]}, async( {loginPage, page})=>{
        await loginPage.login(users.standard.username, users.standard.password);
        await expect(page).toHaveURL(/inventory\.html/);
    });

    test('invalid login show error', {tag: '@smoke'} , async({loginPage})=>{
        await loginPage.login('wrong_user', 'wrong_Passws');
        await expect(loginPage.error).toContainText('Username is reqiroed');
    });

    test('empty fields show validation errors', { tag: ['@regression'] }, async({loginPage})=>{
        await loginPage.loginButton.click();
        await expect.soft(loginPage.error).toContainText('Username is required');

        await loginPage.username.fill(users.standard.username);
        await loginPage.loginButton.click();
        await expect(loginPage.error).toContainText('Password is required');
    });

    test('locked-out user is blocked', {tag: [ '@smoke', '@regression' ] }, async ({ loginPage, page })=>{
        await loginPage.login(users.lockedOut.username, users.lockedOut.password);
        await expect(loginPage.error).toContainText('locked out');
        await expect(page).not.toHaveURL(/inventory/);
    });
});

test('logout returns to login page', { tag: '@regression'}, async ({ loggedInInventory, loginPage, page })=>{
    await loggedInInventory.header.logout();
    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();
})