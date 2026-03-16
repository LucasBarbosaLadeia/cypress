it('Exclui produto', () => {
  cy.visit('http://localhost:5173')
  cy.get('[data-testid="delete-product-button"]').first().click()

})