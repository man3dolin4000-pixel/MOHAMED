import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";

import HomePage from "../../../pages/HomePage";

const homePage = new HomePage();

Given("I open the website", () => {

    homePage.visitWebsite();
});

Then("the home page should load successfully", () => {

    homePage.verifyHomePageLoaded();
});