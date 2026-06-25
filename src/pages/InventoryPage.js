class InventoryPage {

    constructor(page) {

        this.page = page;

        // Product Listing
        this.productItems = '.inventory_item';
        this.productNames = '.inventory_item_name';
        this.productPrices = '.inventory_item_price';
        this.productDescriptions = '.inventory_item_desc';
        this.productImages = '.inventory_item_img img';

        // Cart
        this.cartIcon = '.shopping_cart_link';

        // Sorting
        this.sortDropdown = '.product_sort_container';
    }

    // Product Validation

    async getProductCount() {

        return await this.page
            .locator(this.productItems)
            .count();
    }

    // Cart Functionality

    async addBackpack() {

        await this.page.click(
            '[data-test="add-to-cart-sauce-labs-backpack"]'
        );
    }

    async addBikeLight() {

        await this.page.click(
            '[data-test="add-to-cart-sauce-labs-bike-light"]'
        );
    }

    async removeBackpack() {

        await this.page.click(
            '[data-test="remove-sauce-labs-backpack"]'
        );
    }

    async openCart() {

        await this.page.click(
            this.cartIcon
        );
    }

    // Product Detail

    async openFirstProduct() {

        await this.page
            .locator('.inventory_item_name')
            .first()
            .click();
    }

    async addProductFromDetail() {

        await this.page.click(
            '[data-test="add-to-cart"]'
        );
    }

    async clickBackToProducts() {

        await this.page.click(
            '[data-test="back-to-products"]'
        );
    }

    // Sorting

    async sortProducts(value) {

        await this.page.selectOption(
            this.sortDropdown,
            value
        );
    }

    async getAllProductNames() {

        return await this.page
            .locator(this.productNames)
            .allTextContents();
    }

    async getAllProductPrices() {

        const prices = await this.page
            .locator(this.productPrices)
            .allTextContents();

        return prices.map(
            price => Number(
                price.replace('$', '')
            )
        );
    }
}

module.exports = InventoryPage;