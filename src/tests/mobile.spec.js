const { test, expect, devices } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

test.describe('Mobile Viewport Module', () => {

    test('TC30 - iPhone 15 View', async ({ browser }) => {

        const context =
            await browser.newContext({
                ...devices['iPhone 15']
            });

        const page =
            await context.newPage();

        const loginPage =
            new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await expect(
            page.locator('#login-button')
        ).toBeVisible();

        await context.close();
    });

    test('TC31 - samsung Galaxy s25 Ultra View', async ({ browser }) => {

        const context =
            await browser.newContext({
                ...devices['samsung Galaxy S25 Ultra']
            });

        const page =
            await context.newPage();

        const loginPage =
            new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await expect(
            page.locator('#login-button')
        ).toBeVisible();

        await context.close();
    });

});