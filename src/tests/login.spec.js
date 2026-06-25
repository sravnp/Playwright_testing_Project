const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const { users } = require('../../test-data/users');

test.describe('SauceDemo Login Module', () => {

    test('TC01 - Valid Login', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            users.validUser.username,
            users.validUser.password
        );

        await expect(page).toHaveURL(/inventory/);
    });

    test('TC02 - Invalid Login', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            users.invalidUser.username,
            users.invalidUser.password
        );

        await expect(
            page.locator('[data-test="error"]')
        ).toBeVisible();
    });

    test('TC03 - Locked User Login', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            users.lockedUser.username,
            users.lockedUser.password
        );

        await expect(
            page.locator('[data-test="error"]')
        ).toContainText('locked out');
    });

    test('TC04 - Empty Username Validation', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.enterPassword('secret_sauce');

        await loginPage.clickLogin();

        await expect(
            page.locator('[data-test="error"]')
        ).toContainText('Username is required');
    });

    test('TC05 - Empty Password Validation', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.enterUsername('standard_user');

        await loginPage.clickLogin();

        await expect(
            page.locator('[data-test="error"]')
        ).toContainText('Password is required');
    });

});