class HomePage {
  visit() {
    cy.visit('/')
    return this
  }

  navigateToLogin() {
    cy.get('a[href="/login"]').click()
    return this
  }

  navigateToProducts() {
    cy.get('a[href="/products"]').click()
    return this
  }

  navigateToCart() {
    cy.get('a[href="/view_cart"]').click()
    return this
  }

  verifyLoggedIn(username) {
    cy.get('a').contains(`Logged in as ${username}`).should('be.visible')
    return this
  }

  logout() {
    cy.get('a[href="/logout"]').click()
    return this
  }

  verifySessionActive() {
    cy.get('a[href="/logout"]').should('be.visible')
    return this
  }

  verifyOnHomePage() {
    cy.url().should('eq', 'https://automationexercise.com/')
    return this
  }
}

module.exports = new HomePage()
