import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from "../../../pages/LoginPage";

const loginPage = new LoginPage();

Given("I open the login page", () => {

    cy.visit("https://practicesoftwaretesting.com/");
});

When("I enter valid login credentials", () => {

    cy.fixture("loginData").then((data) => {

        loginPage.clickSignIn();

        loginPage.enterEmail(data.email);

        loginPage.enterPassword(data.password);

        loginPage.clickLoginButton();
    });
});

Then("login should be successful", () => {

    loginPage.verifySuccessfulLogin();
});