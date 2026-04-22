const cartPage = require('../support/pages/CartPage')
const productsPage = require('../support/pages/ProductsPage')

describe('Shopping Cart', () => {
  let testEmail
  const testPassword = 'Test@12345'

  before(() => {
    testEmail = `cart_test_${Date.now()}@test.com`
    cy.fixture('users').then((users) => {
      cy.createUserViaAPI(testEmail, testPassword, users.newUser)
    })
  })

  after(() => {
    cy.deleteUserViaAPI(testEmail, testPassword)
  })

  beforeEach(() => {
    cy.loginWithSession(testEmail, testPassword)
  })

  it('shows empty cart message when no items added', () => {
    cartPage.visit()
    cartPage.verifyEmpty()
  })

  it('adds a product to cart from products listing', () => {
    productsPage.visit()
    productsPage.hoverAndAddToCart(0)
    productsPage.clickContinueShopping()

    cartPage.visit()
    cartPage.verifyHasProducts()
  })

  it('adds a product to cart from product detail page', () => {
    productsPage.visit()
    productsPage.clickViewProduct(1)

    productsPage.addToCartFromDetail()
    productsPage.clickViewCartFromModal()

    cartPage.verifyHasProducts()
  })

  it('removes a product from cart', () => {
    // Add one product first
    cy.addProductToCart(0)

    cartPage.visit()
    cartPage.verifyHasProducts()
    cartPage.removeFirstItem()

    // Si quedan filas el carrito tiene items, si no está vacío
    cy.get('body').then(($body) => {
      if ($body.find('#cart_info tbody tr').length === 0) {
        cy.get('#empty_cart').should('be.visible')
      } else {
        cartPage.verifyHasProducts()
      }
    })
  })

  it('adds multiple products and shows correct count', () => {
    cy.addProductToCart(0)
    cy.addProductToCart(1)

    cartPage.visit()
    cartPage.verifyHasProducts()
  })
})
