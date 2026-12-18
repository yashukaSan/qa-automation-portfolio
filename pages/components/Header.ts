import { Page, Locator } from '@playwright/test';

export class Header{
    readonly cartLink: Locator;
    readonly cartBadge: Locator;
    private readonly menuBtn: Locator;
    private readonly logoutLink: Locator;

    constructor(page: Page){
        this.cartLink = page.getByTestId('shopping-cart-link');
        this.cartBadge = page.getByTestId('shopping-cart-badge');
        this.menuBtn = page.getByRole('button', { name: 'Open Menu' });
        this.logoutLink = page.getByRole('button', { name: 'Logout' });
    }

    async openCart(){
        await this.cartLink.click();
    }

    async logout(){
        await this.menuBtn.click();
        await this.logoutLink.click();
    }
}