it('Edita produto', () => {
  cy.visit('http://localhost:5173')
  
  cy.get('[data-testid="edit-product-button"]').first().click()

  cy.get('[data-testid="product-name-input"]').clear().type('Notebook Gamer')

  cy.get('[data-testid="save-product-button"]').click()

  cy.contains('Notebook Gamer')

})