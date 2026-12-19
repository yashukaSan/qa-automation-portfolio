import {test as setup, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { standardUser } from '../../data';
import { requiredEnv } from '../../utils/env';
import { AUTH_FILE } from '../../utils/paths'

setup('authenticate as standard user', async ({ page })=>{
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(standardUser.username, requiredEnv('SAUCE_PASSWORD'));
    await expect(page).toHaveURL(/inventory\.html/);
    await page.context().storageState({ path: AUTH_FILE });
});