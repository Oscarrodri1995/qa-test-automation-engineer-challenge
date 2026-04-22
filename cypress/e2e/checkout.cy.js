const cartPage = require('../support/pages/CartPage')
const checkoutPage = require('../support/pages/CheckoutPage')
const loginPage = require('../support/pages/LoginPage')

describe('Checkout Flow', () => {
  let testEmail
  const testPassword = 'Test@12345'
  let paymentData

  before(() => {
    testEmail = `checkout_test_${Date.now()}@test.com`
    cy.fixture('users').then((users) => {
      cy.createUserViaAPI(testEmail, testPassword, users.newUser)
    })
    cy.fixture('users').then((users) => {
      paymentData = users.payment
    })
  })

  after(() => {
    cy.deleteUserViaAPI(testEmail, testPassword)
  })

  it('redirects guest to login when proceeding to checkout', () => {
    cy.addProductToCart(0)
    cartPage.visit()
    cartPage.verifyHasProducts()
    cartPage.proceedToCheckout()

    // Guest sees register/login prompt
    cy.contains('Register / Login account to proceed on checkout').should('be.visible')
  })

  describe('Authenticated checkout', () => {
    beforeEach(() => {
      cy.loginWithSession(testEmail, testPassword)
      cy.addProductToCart(0)
    })

    it('shows delivery address and order summary at checkout', () => {
      cartPage.visit()
      cartPage.proceedToCheckout()

      checkoutPage.verifyAddressDisplayed()
      checkoutPage.verifyOrderReview()
    })

    it('completes full checkout and confirms order', () => {
      cartPage.visit()
      cartPage.proceedToCheckout()

      checkoutPage.verifyAddressDisplayed()
      checkoutPage.placeOrder()

      checkoutPage.fillPaymentDetails(paymentData)
      checkoutPage.confirmOrder()

      checkoutPage.verifyOrderPlaced()
    })
  })
})
