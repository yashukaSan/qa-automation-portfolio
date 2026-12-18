import { Page, Locator } from '@playwright/test';
import { Header } from './components/Header';

export class InventoryPage{
    readonly header: Header;
    readonly items: Locator;
    readonly itemNames: Locator;
    private readonly itemPrices: Locator;
    private readonly sortDropdown: Locator;

    constructor(private readonly page: Page){
        this.header = new Header(page);
        this.items = page.getByTestId('inventory-item');
        this.itemNames = page.getByTestId('inventory-item-name')
        this.itemPrices = page.getByTestId('inventory-item-price')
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

    removeButton(name: string): Locator{
        return this.item(name).getByRole('button', { name: 'Remove'});
    }

    async prices():Promise<number[]>{
        const texts = await this.itemPrices.allTextContents();
        return texts.map((t)=> Number(t.replace('$','')));
    }
}