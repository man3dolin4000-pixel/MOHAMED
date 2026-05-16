class LoginPage {

    clickSignIn() {

        cy.contains("Sign in").click();
    }

    enterEmail(email) {

        cy.get('[data-test="email"]').type(email);
    }

    enterPassword(password) {

        cy.get('[data-test="password"]').type(password);
    }

    clickLoginButton() {

        cy.get('[data-test="login-submit"]').click();
    }

    verifySuccessfulLogin() {

        cy.contains("My account").should("be.visible");
    }
}

export default LoginPage;
describe('Login Test', () => {

   it('Valid Login', () => {

      cy.visit('https://practicesoftwaretesting.com/auth/login')

      cy.get('[data-test="email"]').type('customer@practicesoftwaretesting.com')

      cy.get('[data-test="password"]').type('welcome01')

      cy.get('[data-test="login-submit"]').click()

      cy.url().should('include', '/account')

   })

})