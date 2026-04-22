class CheckoutPage {
  verifyAddressDisplayed() {
    cy.get('#address_delivery').should('be.visible')
    return this
  }

  verifyOrderReview() {
    cy.get('#cart_info').should('be.visible')
    return this
  }

  placeOrder() {
    cy.get('a[href="/payment"]').click()
    cy.url().should('include', '/payment')
    return this
  }

  fillCardName(name) {
    cy.get('[data-qa="name-on-card"]').type(name)
    return this
  }

  fillCardNumber(number) {
    cy.get('[data-qa="card-number"]').type(number)
    return this
  }

  fillCVC(cvc) {
    cy.get('[data-qa="cvc"]').type(cvc)
    return this
  }

  fillExpiryMonth(month) {
    cy.get('[data-qa="expiry-month"]').type(month)
    return this
  }

  fillExpiryYear(year) {
    cy.get('[data-qa="expiry-year"]').type(year)
    return this
  }

  confirmOrder() {
    cy.contains('Pay and Confirm Order').scrollIntoView().click()
    return this
  }

  verifyOrderPlaced() {
    cy.contains('Order Placed!').should('be.visible')
    return this
  }

  fillPaymentDetails(payment) {
    this.fillCardName(payment.name)
    this.fillCardNumber(payment.cardNumber)
    this.fillCVC(payment.cvc)
    this.fillExpiryMonth(payment.expiryMonth)
    this.fillExpiryYear(payment.expiryYear)
    return this
  }
}

module.exports = new CheckoutPage()
