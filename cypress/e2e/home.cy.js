describe('Home Page Test', () => {

  beforeEach(() => {
    cy.visit('https://practicesoftwaretesting.com')
  })

  it('Open Website Successfully', () => {

    cy.url().should('include', 'practicesoftwaretesting')

    cy.contains('Categories').should('be.visible')

  })

})