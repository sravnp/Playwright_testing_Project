class CheckoutPage {

    constructor(page) {

        this.page = page;

        this.checkoutButton = '#checkout';

        this.firstName = '#first-name';
        this.lastName = '#last-name';
        this.postalCode = '#postal-code';

        this.continueButton = '#continue';
        this.finishButton = '#finish';

        this.errorMessage = '[data-test="error"]';
        this.confirmationHeader = '.complete-header';
    }

    async clickCheckout() {

        await this.page.click(this.checkoutButton);
    }

    async enterCheckoutInfo(
        firstName,
        lastName,
        postalCode
    ) {

        await this.page.fill(
            this.firstName,
            firstName
        );

        await this.page.fill(
            this.lastName,
            lastName
        );

        await this.page.fill(
            this.postalCode,
            postalCode
        );
    }

    async clickContinue() {

        await this.page.click(
            this.continueButton
        );
    }

    async clickFinish() {

        await this.page.click(
            this.finishButton
        );
    }

    async getErrorMessage() {

        return await this.page
            .locator(this.errorMessage)
            .textContent();
    }

    async getConfirmationMessage() {

        return await this.page
            .locator(this.confirmationHeader)
            .textContent();
    }
}

module.exports = CheckoutPage;