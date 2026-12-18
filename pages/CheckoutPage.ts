import { Page, Locator } from '@playwright/test';
import { Header } from './components/Header';

export class CheckoutPage {
    readonly header: Header;
    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly postalCode: Locator;
    private readonly continueBtn: Locator;
    private readonly finishBtn: Locator;
    readonly error: Locator;
    readonly completeHeader: Locator;
    readonly overviewItems: Locator;

    constructor(page: Page) {
        this.header = new Header(page);
        this.overviewItems = page.getByTestId('inventory-item');
        this.firstName = page.getByTestId('firstName');
        this.lastName = page.getByTestId('lastName');
        this.postalCode = page.getByTestId('postalCode');
        this.continueBtn = page.getByTestId('continue');
        this.finishBtn = page.getByTestId('finish');
        this.error = page.getByTestId('error');
        this.completeHeader = page.getByTestId('complete-header');
    }

    async fillInfo(first: string, last: string, zip: string) {
        await this.firstName.fill(first);
        await this.lastName.fill(last);
        await this.postalCode.fill(zip);
    }

    async fillFirstName(val : string){ await this.firstName.fill(val);}
    async fillLastName(val: string){ await this.lastName.fill(val);}

    async continueToOverview(){ await this.overviewItems.click();}
    async finish(){ await this.finishBtn.click();}
}