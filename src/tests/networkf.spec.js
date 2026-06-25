const { test, expect } = require('@playwright/test');

test.describe('Network Failure Module', () => {

    test('TC37 - Abort Network Request', async ({ page }) => {

        await page.route(
            '**/*',
            route => route.abort()
        );

        let failed = false;

        try {

            await page.goto(
                'https://www.saucedemo.com'
            );

        } catch {

            failed = true;
        }

        expect(failed).toBeTruthy();

    });

});