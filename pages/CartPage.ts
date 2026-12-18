import { Page, Locator } from '@playwright/test';
import { Header } from './components/Header';

export class CartPage{
    readonly header: Header;
    readonly items: Locator;
    private readonly checkoutBtn: Locator;

    constructor(page: Page){
        this.header = new Header(page);
        this.items = page.getByTestId('inventory-item');
        this.checkoutBtn = page.getByTestId('checkout');
    }

    async checkout(){
        await this.checkoutBtn.click();
    }
}