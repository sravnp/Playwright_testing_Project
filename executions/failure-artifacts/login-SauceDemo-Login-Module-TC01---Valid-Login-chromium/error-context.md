# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> SauceDemo Login Module >> TC01 - Valid Login
- Location: src\tests\login.spec.js:7:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /wrongpage/
Received string:  "https://www.saucedemo.com/inventory.html"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × unexpected value "https://www.saucedemo.com/inventory.html"

```

```yaml
- button "Open Menu"
- img "Open Menu"
- text: Swag Labs Products Name (A to Z)
- combobox:
  - option "Name (A to Z)" [selected]
  - option "Name (Z to A)"
  - option "Price (low to high)"
  - option "Price (high to low)"
- link "Sauce Labs Backpack":
  - /url: "#"
  - img "Sauce Labs Backpack"
- link "Sauce Labs Backpack":
  - /url: "#"
- text: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection. $29.99
- button "Add to cart"
- link "Sauce Labs Bike Light":
  - /url: "#"
  - img "Sauce Labs Bike Light"
- link "Sauce Labs Bike Light":
  - /url: "#"
- text: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included. $9.99
- button "Add to cart"
- link "Sauce Labs Bolt T-Shirt":
  - /url: "#"
  - img "Sauce Labs Bolt T-Shirt"
- link "Sauce Labs Bolt T-Shirt":
  - /url: "#"
- text: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt. $15.99
- button "Add to cart"
- link "Sauce Labs Fleece Jacket":
  - /url: "#"
  - img "Sauce Labs Fleece Jacket"
- link "Sauce Labs Fleece Jacket":
  - /url: "#"
- text: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office. $49.99
- button "Add to cart"
- link "Sauce Labs Onesie":
  - /url: "#"
  - img "Sauce Labs Onesie"
- link "Sauce Labs Onesie":
  - /url: "#"
- text: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel. $7.99
- button "Add to cart"
- link "Test.allTheThings() T-Shirt (Red)":
  - /url: "#"
  - img "Test.allTheThings() T-Shirt (Red)"
- link "Test.allTheThings() T-Shirt (Red)":
  - /url: "#"
- text: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton. $15.99
- button "Add to cart"
- contentinfo:
  - list:
    - listitem:
      - link "Twitter":
        - /url: https://twitter.com/saucelabs
    - listitem:
      - link "Facebook":
        - /url: https://www.facebook.com/saucelabs
    - listitem:
      - link "LinkedIn":
        - /url: https://www.linkedin.com/company/sauce-labs/
  - text: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const LoginPage = require('../pages/LoginPage');
  3  | const { users } = require('../../test-data/users');
  4  | 
  5  | test.describe('SauceDemo Login Module', () => {
  6  | 
  7  |     test('TC01 - Valid Login', async ({ page }) => {
  8  | 
  9  |         const loginPage = new LoginPage(page);
  10 | 
  11 |         await loginPage.navigateToLoginPage();
  12 | 
  13 |         await loginPage.login(
  14 |             users.validUser.username,
  15 |             users.validUser.password
  16 |         );
  17 | 
> 18 |         await expect(page).toHaveURL(/wrongpage/);
     |                            ^ Error: expect(page).toHaveURL(expected) failed
  19 |     });
  20 | 
  21 |     test('TC02 - Invalid Login', async ({ page }) => {
  22 | 
  23 |         const loginPage = new LoginPage(page);
  24 | 
  25 |         await loginPage.navigateToLoginPage();
  26 | 
  27 |         await loginPage.login(
  28 |             users.invalidUser.username,
  29 |             users.invalidUser.password
  30 |         );
  31 | 
  32 |         await expect(
  33 |             page.locator('[data-test="error"]')
  34 |         ).toBeVisible();
  35 |     });
  36 | 
  37 |     test('TC03 - Locked User Login', async ({ page }) => {
  38 | 
  39 |         const loginPage = new LoginPage(page);
  40 | 
  41 |         await loginPage.navigateToLoginPage();
  42 | 
  43 |         await loginPage.login(
  44 |             users.lockedUser.username,
  45 |             users.lockedUser.password
  46 |         );
  47 | 
  48 |         await expect(
  49 |             page.locator('[data-test="error"]')
  50 |         ).toContainText('locked out');
  51 |     });
  52 | 
  53 |     test('TC04 - Empty Username Validation', async ({ page }) => {
  54 | 
  55 |         const loginPage = new LoginPage(page);
  56 | 
  57 |         await loginPage.navigateToLoginPage();
  58 | 
  59 |         await loginPage.enterPassword('secret_sauce');
  60 | 
  61 |         await loginPage.clickLogin();
  62 | 
  63 |         await expect(
  64 |             page.locator('[data-test="error"]')
  65 |         ).toContainText('Username is required');
  66 |     });
  67 | 
  68 |     test('TC05 - Empty Password Validation', async ({ page }) => {
  69 | 
  70 |         const loginPage = new LoginPage(page);
  71 | 
  72 |         await loginPage.navigateToLoginPage();
  73 | 
  74 |         await loginPage.enterUsername('standard_user');
  75 | 
  76 |         await loginPage.clickLogin();
  77 | 
  78 |         await expect(
  79 |             page.locator('[data-test="error"]')
  80 |         ).toContainText('Password is required');
  81 |     });
  82 | 
  83 | });
```