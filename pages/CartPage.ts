import { Page, Locator } from '@playwright/test';

export class CartPage{
    readonly items: Locator;
    readonly checkoutBtn: Locator;

    constructor(page: Page){
        this.items = page.getByTestId('inventory-items');
        this.checkoutBtn = page.getByTestId('checkout');
    }
}