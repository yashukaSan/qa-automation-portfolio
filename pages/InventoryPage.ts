import { Page, Locator } from '@playwright/test';

export class InventoryPage{
    readonly items: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;
    readonly sortDropdown: Locator;

    constructor(private readonly page: Page){
        this.items = page.getByTestId('inventory-item');
        this.cartBadge = page.getByTestId('shopping-cart-badge')
        this.cartLink = page.getByTestId('shopping-cart-link')
        this.sortDropdown = page.getByTestId('product-sort-container');
    }

    item(name: string){
        return this.items.filter({ hasText: name });
    }

    async addToCart(name: string){
        await this.item(name).getByRole('button', { name: 'Add to cart' }).click();
    }

    async removeFromCart(name: string){
        await this.item(name).getByRole('button', { name: 'Remove'}).click();
    }

    async sortBy(option: 'az'|'za'|"lohi"| 'hilo'){
        await this.sortDropdown.selectOption(option);
    }

    names(){
        return this.page.getByTestId('inventory-item-name')
    }

    async prices():Promise<number[]>{
        const texts = await this.page.getByTestId('inventory-item-price').allTextContents();
        return texts.map((t)=> Number(t.replace('$','')));
    }

    async logout(){
        await this.page.getByRole('button', { name: 'Open Menu' }).click();
        await this.page.getByRole('link', { name: 'Logout'}).click();
    }
}