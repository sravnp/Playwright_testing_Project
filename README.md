+ Playwright SauceDemo Capstone Project 

## Project Overview

This project is an End-to-End Test Automation Framework developed using Playwright with JavaScript for the SauceDemo application.

Application Under Test:

https://www.saucedemo.com

The framework follows the Page Object Model (POM) design pattern and includes functional, UI, mobile, accessibility, network, and API mocking test scenarios.

---

## Tech Stack

* Playwright
* JavaScript
* HTML Reports
* VS Code

---

## Framework Features

* Page Object Model (POM)
* Cross Browser Support
* HTML Reporting
* Screenshots on Failure
* Videos on Failure
* Traces on Failure
* Parallel Execution
* Retry Strategy
* API Mocking
* Network Failure Simulation
* Mobile Viewport Testing
* Accessibility Validation

---

## Project Structure

CAPSTONE PROJECT
│
├── src
│   ├── pages
│   │   ├── LoginPage.js
│   │   ├── InventoryPage.js
│   │   ├── CartPage.js
│   │   └── CheckoutPage.js
│   │
│   └── tests
│       ├── login.spec.js
│       ├── products.spec.js
│       ├── cart.spec.js
│       ├── checkout.spec.js
│       ├── productDetail.spec.js
│       ├── sorting.spec.js
│       ├── mobile.spec.js
│       ├── accessibility.spec.js
│       ├── apiMock.spec.js
│       └── network.spec.js
│
├── test-data
│   └── users.js
│
├── playwright.config.js
├── package.json
└── README.md

---

## Test Scenarios Covered

### Login Automation

* Valid Login
* Invalid Login
* Locked User Login
* Empty Field Validation

### Product Validation

* Verify Product Listing
* Verify Product Details
* Validate Product Name,Price, and Description

### Cart Functionality

* Add Products to Cart
* Remove products from Cart
* Validate Cart Badge Count
* Add Multiple Products

### Checkout Flow

* Validate Checkout with Empty Fields
* Complete Successful Checkout
* Verify Order Confirmation Message

### Product Detail

* Open Product Detail
* Validate Product Name
* Validate Product Price
* Add Product To Cart
* Back Navigation

### Sorting Validation

* Sort A-Z
* Sort Z-A
* Sort Low-High
* Sort High-Low

### Mobile Testing

* iPhone Viewport
* Android Viewport

### Accessibility Checks

* Username Placeholder Validation
* Password Placeholder Validation
* Login Button Validation

### API Mocking

* route.fulfill()

### Network Failure Simulation

* route.abort()

---

## Installation

Install dependencies:

npm install
```

Install Playwright browsers:

npx playwright install
```

---

## Execute Tests

Run all tests:

npx playwright test
```

Run a specific test file:

npx playwright test src/tests/login.spec.js
```

Run tests in headed mode:

npx playwright test --headed
```

---

## Generate HTML Report

Execute:

npx playwright show-report
```

---

## Reporting and Debugging

The framework automatically captures:

* Screenshots on Failure
* Videos on Failure
* Traces on Failure

Artifacts are stored inside:

playwright-report/
test-results/
```

---

## Parallel Execution

Parallel execution is enabled using:

```javascript
fullyParallel: true
```

---

## Retry Strategy

Retry configuration:

```javascript
retries: process.env.CI ? 2 : 0
```

---

## Author

Sravan Penugonda

Playwright SauceDemo Capstone Project
