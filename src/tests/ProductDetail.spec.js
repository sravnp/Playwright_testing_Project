const { test, expect } = require('@playwright/test');

const LoginPage =
require('../pages/LoginPage');

const InventoryPage =
require('../pages/InventoryPage');

test.describe(
'Product Detail Module', () => {

    test.beforeEach(async ({ page }) => {

        const loginPage =
            new LoginPage(page);

        await loginPage
            .navigateToLoginPage();

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );
    });

    test(
    'TC21 - Open Product Detail',
    async ({ page }) => {

        const inventory =
            new InventoryPage(page);

        await inventory
            .openFirstProduct();

        await expect(
            page.locator(
                '.inventory_details_name'
            )
        ).toBeVisible();
    });

    test(
    'TC22 - Validate Product Detail Name',
    async ({ page }) => {

        const inventory =
            new InventoryPage(page);

        await inventory
            .openFirstProduct();

        await expect(
            page.locator(
                '.inventory_details_name'
            )
        ).not.toBeEmpty();
    });

    test(
    'TC23 - Validate Product Detail Price',
    async ({ page }) => {

        const inventory =
            new InventoryPage(page);

        await inventory
            .openFirstProduct();

        await expect(
            page.locator(
                '.inventory_details_price'
            )
        ).toBeVisible();
    });

    test(
    'TC24 - Add To Cart From Detail',
    async ({ page }) => {

        const inventory =
            new InventoryPage(page);

        await inventory
            .openFirstProduct();

        await inventory
            .addProductFromDetail();

        await expect(
            page.locator(
                '.shopping_cart_badge'
            )
        ).toHaveText('1');
    });

    test(
    'TC25 - Back Navigation',
    async ({ page }) => {

        const inventory =
            new InventoryPage(page);

        await inventory
            .openFirstProduct();

        await inventory
            .clickBackToProducts();

        await expect(
            page
        ).toHaveURL(/inventory/);
    });

});