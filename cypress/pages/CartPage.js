class CartPage {

    openFirstProduct() {

        cy.get(".card").first().click();
    }

addProductToCart() {

    cy.contains("Combination Pliers")
      .click();

}

clickAddToCartButton() {

    cy.contains("Add to cart")
      .should("be.visible")
      .click();

}

    openCart() {

        cy.get('[data-test="nav-cart"]').click();
    }

    verifyProductAdded() {

        cy.contains("Proceed to checkout").should("be.visible");
    }
}

export default CartPage;