class HomePage {

    visitWebsite() {

        cy.visit("https://practicesoftwaretesting.com/");
    }

    verifyHomePageLoaded() {

        cy.url().should("include", "practicesoftwaretesting");

        cy.contains("Categories").should("be.visible");
    }
}

export default HomePage;