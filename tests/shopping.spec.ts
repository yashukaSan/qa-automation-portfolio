import { test, expect } from '../fixtures';
import { users } from '../data/users';

test.describe('Shopping', ()=>{
    test.beforeEach(async ({ loginPage, inventoryPage })=>{
        await loginPage.login(users.standard.username, users.standard.password);
        await expect(inventoryPage.items).toHaveCount(6);
    });

    test.afterEach(async({page}, testInfo)=>{
        if(testInfo.status !== testInfo.expectedStatus){
            console.log(`"${testInfo.title}" has failed on ${page.url()}`);
        }
    });

    test('add and remove an item', {tag: ['@smoke', '@regression']}, async({ inventoryPage })=>{
        await inventoryPage.addToCart('Sauce Labs Backpack');
        await expect(inventoryPage.item('Sauce Labs Backpack').getByRole('button', {name: 'Remove'})).toBeVisible();

        await inventoryPage.removeFromCart('Sauce Labs Backpack');
        await expect(inventoryPage.cartBadge).toBeHidden();
    });

    test('cart badge reflect number of items', {tag: ['@regression']} , async({inventoryPage})=>{
        await inventoryPage.addToCart('Sauce Labs Backpack');
        await inventoryPage.addToCart('Sauce Labs Bike Light');
        await expect(inventoryPage.cartBadge).toHaveText('2');

        await inventoryPage.removeFromCart('Sauce Labs Bike Light');
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    test('checkout happy path', {tag: ['@smoke', '@regression']}, async({inventoryPage, cartPage, checkoutPage, page})=>{
        await test.step('Add item and open cart', async ()=>{
            await inventoryPage.addToCart('Sauce Labs Backpack');
            await inventoryPage.cartLink.click();
            await expect(page).toHaveURL(/cart\.html/);
            await expect(cartPage.items).toHaveCount(1);
        });

        await test.step('Enter shipping information', async()=>{
            await cartPage.checkoutBtn.click();
            await checkoutPage.fillInfo('Yogesh', 'Sahu', '457561');
            await checkoutPage.continueBtn.click();
        });

        await test.step('Review the order', async()=>{
            await expect(page).toHaveURL(/checkout-step-two/);
            await expect(cartPage.items).toHaveCount(1);
        });

        await test.step('Finish and confirm', async()=>{
            await checkoutPage.finishBtn.click();
            await expect(page).toHaveURL(/checkout-complete/);
            await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
        });
    });
    test('checkout validation errors', { tag: ['@regression']}, async({inventoryPage, cartPage, checkoutPage})=>{
        await inventoryPage.addToCart('Sauce Labs Backpack');
        await inventoryPage.cartLink.click();
        await cartPage.checkoutBtn.click();

        await test.step('First name required', async()=>{
            await checkoutPage.continueBtn.click();
            await expect(checkoutPage.error).toContainText('First Name is required');
        });

        await test.step('Last name is required',async()=>{
            await checkoutPage.firstName.fill('Yashuka');
            await checkoutPage.continueBtn.click();
            await expect(checkoutPage.error).toContainText('Last Name is required');
        });

        await test.step('Postal Code is required',async()=>{
            await checkoutPage.lastName.fill('Kateru');
            await checkoutPage.continueBtn.click();
            await expect(checkoutPage.error).toContainText(' Postal Code is required');
        });
    });

    test('sort by name and price', {tag:['@regression']}, async({ inventoryPage })=>{
        const names = await inventoryPage.names().allTextContents();
        const prices = await inventoryPage.prices();

        await inventoryPage.sortBy('za');
        await expect(inventoryPage.names()).toHaveText([...names].sort().reverse());

        await inventoryPage.sortBy('lohi');
        await expect.poll(()=> inventoryPage.prices()).toEqual([...prices].sort((a,b)=> a-b));
    });
})