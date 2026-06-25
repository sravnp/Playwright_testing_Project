const { test, expect } = require('@playwright/test');

test.describe('Accessibility Module', () => {

    test.beforeEach(async ({ page }) => {

        await page.goto(
            'https://www.saucedemo.com',
            {
                waitUntil: 'domcontentloaded',
                timeout: 60000
            }
        );
    });

    test('TC33 - Username Placeholder Validation', async ({ page }) => {

        await expect(
            page.locator('#user-name')
        ).toHaveAttribute(
            'placeholder',
            'Username'
        );

    });

    test('TC34 - Password Placeholder Validation', async ({ page }) => {

        await expect(
            page.locator('#password')
        ).toHaveAttribute(
            'placeholder',
            'Password'
        );

    });

    test('TC35 - Login Button Validation', async ({ page }) => {

        await expect(
            page.locator('#login-button')
        ).toHaveValue(
            'Login'
        );

    });

});