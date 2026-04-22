class CartPage {
  visit() {
    cy.visit('/view_cart')
    return this
  }

  verifyEmpty() {
    cy.get('#empty_cart').should('be.visible')
    return this
  }

  verifyHasProducts() {
    cy.get('#cart_info tbody tr').should('have.length.gte', 1)
    return this
  }

  getCartRows() {
    return cy.get('#cart_info tbody tr')
  }

  removeFirstItem() {
    cy.get('.cart_quantity_delete').first().click()
    return this
  }

  verifyProductInCart(productName) {
    cy.get('.cart_description').contains(productName).should('be.visible')
    return this
  }

  proceedToCheckout() {
    cy.get('.btn.btn-default.check_out').click()
    return this
  }

  verifyCartRowCount(expectedCount) {
    cy.get('#cart_info tbody tr').should('have.length', expectedCount)
    return this
  }

  verifyItemRemoved() {
    cy.get('#empty_cart').should('be.visible')
    return this
  }
}

module.exports = new CartPage()
