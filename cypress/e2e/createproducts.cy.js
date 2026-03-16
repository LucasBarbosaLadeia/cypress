describe('CRUD Produtos', () => {

  it('Cria um produto', () => {

    cy.visit('http://localhost:5173')

    cy.get('[data-testid="create-product-button"]').click()

    cy.get('[data-testid="product-name-input"]').type('Notebook')

    cy.get('[data-testid="product-price-input"]').type('3500')

    cy.get('[data-testid="product-category-input"]').type('Eletrônicos')

    cy.get('[data-testid="save-product-button"]').click()

    cy.contains('Notebook')

  })

})