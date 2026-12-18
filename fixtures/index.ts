import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../data/users';

type Pages = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    loggedInInventory: InventoryPage;
};

export const test = base.extend<Pages>({
    loginPage: async ({ page }, use ) => { await use(new LoginPage(page)); },

    inventoryPage: async ({ page }, use) => { await use(new InventoryPage(page)); },

    cartPage: async ({ page }, use) => { await use(new CartPage(page)); },

    checkoutPage: async ({ page }, use)=>{ await use(new CheckoutPage(page)); },

    loggedInInventory: async ({ loginPage, inventoryPage }, use)=>{
        await loginPage.goto();
        await loginPage.login(users.standard.username, users.standard.password);
        await inventoryPage.items.first().waitFor();
        await use(inventoryPage);
    },
});

export { expect } from '@playwright/test';