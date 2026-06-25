const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');

test.describe('Cart Functionality Module', () => {

    test.beforeEach(async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );
    });

    test('TC11 - Add Single Product', async ({ page }) => {

        const inventory = new InventoryPage(page);

        await inventory.addBackpack();

        await expect(
            page.locator('.shopping_cart_badge')
        ).toHaveText('1');
    });

    test('TC12 - Add Multiple Products', async ({ page }) => {

        const inventory = new InventoryPage(page);

        await inventory.addBackpack();
        await inventory.addBikeLight();

        await expect(
            page.locator('.shopping_cart_badge')
        ).toHaveText('2');
    });

    test('TC13 - Remove Product', async ({ page }) => {

        const inventory = new InventoryPage(page);

        await inventory.addBackpack();

        await inventory.removeBackpack();

        await expect(
            page.locator('.shopping_cart_badge')
        ).toHaveCount(0);
    });

    test('TC14 - Validate Cart Badge Count', async ({ page }) => {

        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.addBackpack();

        const count =
            await cart.getCartBadgeCount();

        expect(count).toBe('1');
    });

    test('TC15 - Validate Cart Contents', async ({ page }) => {

        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.addBackpack();

        await inventory.openCart();

        const itemCount =
            await cart.getCartItemCount();

        expect(itemCount).toBe(1);
    });

});