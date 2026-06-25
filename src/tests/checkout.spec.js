const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CheckoutPage = require('../pages/CheckoutPage');

test.describe('Checkout Flow Module', () => {

    test.beforeEach(async ({ page }) => {

        const loginPage = new LoginPage(page);
        const inventory = new InventoryPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

        await inventory.addBackpack();

        await inventory.openCart();
    });

    test('TC16 - Empty Checkout Fields', async ({ page }) => {

        const checkout = new CheckoutPage(page);

        await checkout.clickCheckout();

        await checkout.clickContinue();

        await expect(
            page.locator('[data-test="error"]')
        ).toBeVisible();

    });

    test('TC17 - Missing First Name', async ({ page }) => {

        const checkout = new CheckoutPage(page);

        await checkout.clickCheckout();

        await checkout.enterCheckoutInfo(
            '',
            'Bob',
            '600042'
        );

        await checkout.clickContinue();

        await expect(
            page.locator('[data-test="error"]')
        ).toContainText('First Name');
    });

    test('TC18 - Missing Last Name', async ({ page }) => {

        const checkout = new CheckoutPage(page);

        await checkout.clickCheckout();

        await checkout.enterCheckoutInfo(
            'Bob',
            '',
            '600042'
        );

        await checkout.clickContinue();

        await expect(
            page.locator('[data-test="error"]')
        ).toContainText('Last Name');
    });

    test('TC19 - Missing Postal Code', async ({ page }) => {

        const checkout = new CheckoutPage(page);

        await checkout.clickCheckout();

        await checkout.enterCheckoutInfo(
            'Bob',
            'Marley',
            ''
        );

        await checkout.clickContinue();

        await expect(
            page.locator('[data-test="error"]')
        ).toContainText('Postal Code');
    });

    test('TC20 - Successful Checkout', async ({ page }) => {

        const checkout = new CheckoutPage(page);

        await checkout.clickCheckout();

        await checkout.enterCheckoutInfo(
            'Bob',
            'Marley',
            '600042'
        );

        await checkout.clickContinue();

        await checkout.clickFinish();

        await expect(
            page.locator('.complete-header')
        ).toHaveText('Thank you for your order!');
    });

});