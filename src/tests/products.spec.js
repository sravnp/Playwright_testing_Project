const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');

test.describe('Product Validation Module', () => {

    test.beforeEach(async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );
    });

    test('TC06 - Verify Product Listing', async ({ page }) => {

        const inventoryPage = new InventoryPage(page);

        const count = await inventoryPage.getProductCount();

        expect(count).toBeGreaterThan(0);
    });

    test('TC07 - Verify Product Name', async ({ page }) => {

        await expect(
            page.locator('.inventory_item_name').first()
        ).toBeVisible();
    });

    test('TC08 - Verify Product Price', async ({ page }) => {

        await expect(
            page.locator('.inventory_item_price').first()
        ).toBeVisible();
    });

    test('TC09 - Verify Product Description', async ({ page }) => {

        await expect(
            page.locator('.inventory_item_desc').first()
        ).toBeVisible();
    });

    test('TC10 - Verify Product Image', async ({ page }) => {

        await expect(
            page.locator('.inventory_item_img img').first()
        ).toBeVisible();
    });

});