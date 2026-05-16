import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import CartPage from "../../../pages/CartPage";

const cartPage = new CartPage();

Given("I open the shopping website", () => {

    cy.visit("https://practicesoftwaretesting.com/");
});

When("I add a product to the cart", () => {

    cartPage.openFirstProduct();

    cartPage.addProductToCart();

    cartPage.clickAddToCartButton();

    cartPage.openCart();

});

Then("the product should be added successfully", () => {

    cy.url().should("include", "checkout/cart");

    cy.contains("Combination Pliers")
      .should("be.visible");

    cartPage.verifyProductAdded();

});