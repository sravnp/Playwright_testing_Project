class CartPage {

    constructor(page) {

        this.page = page;

        this.cartBadge = '.shopping_cart_badge';
        this.cartItems = '.cart_item';
    }

    async getCartBadgeCount() {

        return await this.page
            .locator(this.cartBadge)
            .textContent();
    }

    async getCartItemCount() {

        return await this.page
            .locator(this.cartItems)
            .count();
    }
}

module.exports = CartPage;