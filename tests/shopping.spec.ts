import { test, expect } from '../fixtures';

test.describe('Shopping', ()=>{
    test('add and remove an item', {tag: ['@smoke', '@regression']}, async({ loggedInInventory })=>{
        await loggedInInventory.addToCart('Sauce Labs Backpack');
        await expect(loggedInInventory.removeButton('Sauce Labs Backpack')).toBeVisible();

        await loggedInInventory.removeFromCart('Sauce Labs Backpack');
        await expect(loggedInInventory.header.cartBadge).toBeHidden();
    });

    test('cart badge reflect number of items', {tag: ['@regression']} , async({loggedInInventory})=>{
        await loggedInInventory.addToCart('Sauce Labs Backpack');
        await loggedInInventory.addToCart('Sauce Labs Bike Light');
        await expect(loggedInInventory.header.cartBadge).toHaveText('2');

        await loggedInInventory.removeFromCart('Sauce Labs Bike Light');
        await expect(loggedInInventory.header.cartBadge).toHaveText('1');
    });

    test('checkout happy path', {tag: ['@smoke', '@regression']}, async({loggedInInventory, cartPage, checkoutPage, page})=>{
        await test.step('Add item and open cart', async ()=>{
            await loggedInInventory.addToCart('Sauce Labs Backpack');
            await loggedInInventory.header.cartLink.click();
            await expect(page).toHaveURL(/cart\.html/);
            await expect(cartPage.items).toHaveCount(1);
        });

        await test.step('Enter shipping information', async()=>{
            await cartPage.checkout();
            await checkoutPage.fillInfo('Yogesh', 'Sahu', '457561');
            await checkoutPage.continueToOverview();
        });

        await test.step('Review the order', async()=>{
            await expect(page).toHaveURL(/checkout-step-two/);
            await expect(cartPage.items).toHaveCount(1);
        });

        await test.step('Finish and confirm', async()=>{
            await checkoutPage.finish();
            await expect(page).toHaveURL(/checkout-complete/);
            await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
        });
    });
    test('checkout validation errors', { tag: ['@regression']}, async({loggedInInventory, cartPage, checkoutPage})=>{
        await loggedInInventory.addToCart('Sauce Labs Backpack');
        await loggedInInventory.header.cartLink.click();
        await cartPage.checkout();

        await test.step('First name required', async()=>{
            await checkoutPage.continueToOverview();
            await expect(checkoutPage.error).toContainText('First Name is required');
        });

        await test.step('Last name is required',async()=>{
            await checkoutPage.fillFirstName('Yashuka');
            await checkoutPage.continueToOverview();
            await expect(checkoutPage.error).toContainText('Last Name is required');
        });

        await test.step('Postal Code is required',async()=>{
            await checkoutPage.fillFirstName('Kateru');
            await checkoutPage.continueToOverview();
            await expect(checkoutPage.error).toContainText(' Postal Code is required');
        });
    });

    test('sort by name and price', {tag:['@regression']}, async({ loggedInInventory })=>{
        const names = await loggedInInventory.itemNames.allTextContents();
        const prices = await loggedInInventory.prices();

        await loggedInInventory.sortBy('za');
        await expect(loggedInInventory.itemNames).toHaveText([...names].sort().reverse());

        await loggedInInventory.sortBy('lohi');
        await expect.poll(()=> loggedInInventory.prices()).toEqual([...prices].sort((a,b)=> a-b));
    });
})