const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');

test.describe('Sorting Validation Module', () => {

    test.beforeEach(async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );
    });

    test('TC26 - Sort A-Z', async ({ page }) => {

        const inventory = new InventoryPage(page);

        await inventory.sortProducts('az');

        const names =
            await inventory.getAllProductNames();

        const sorted =
            [...names].sort();

        expect(names).toEqual(sorted);
    });

    test('TC27 - Sort Z-A', async ({ page }) => {

        const inventory = new InventoryPage(page);

        await inventory.sortProducts('za');

        const names =
            await inventory.getAllProductNames();

        const sorted =
            [...names].sort().reverse();

        expect(names).toEqual(sorted);
    });

    test('TC28 - Sort Low-High', async ({ page }) => {

        const inventory = new InventoryPage(page);

        await inventory.sortProducts('lohi');

        const prices =
            await inventory.getAllProductPrices();

        const sorted =
            [...prices].sort((a, b) => a - b);

        expect(prices).toEqual(sorted);
    });

    test('TC29 - Sort High-Low', async ({ page }) => {

        const inventory = new InventoryPage(page);

        await inventory.sortProducts('hilo');

        const prices =
            await inventory.getAllProductPrices();

        const sorted =
            [...prices].sort((a, b) => b - a);

        expect(prices).toEqual(sorted);
    });

});