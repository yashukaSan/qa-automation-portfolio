import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly postalCode: Locator;
    readonly continueBtn: Locator;
    readonly finishBtn: Locator;
    readonly error: Locator;
    readonly completeHeader: Locator;

    constructor(page: Page) {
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
}