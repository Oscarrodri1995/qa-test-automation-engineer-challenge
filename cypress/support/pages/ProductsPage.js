class ProductsPage {
  visit() {
    cy.visit('/products')
    return this
  }

  verifyPageLoaded() {
    cy.contains('All Products').should('be.visible')
    return this
  }

  searchProduct(term) {
    cy.get('#search_product').clear().type(term)
    cy.get('#submit_search').click()
    return this
  }

  verifySearchResultsHeading() {
    cy.contains('Searched Products').should('be.visible')
    return this
  }

  verifyProductsCount(min = 1) {
    cy.get('.productinfo').should('have.length.gte', min)
    return this
  }

  verifyNoProducts() {
    cy.get('.productinfo').should('not.exist')
    return this
  }

  clickViewProduct(index = 0) {
    cy.get('.choose a').eq(index).click()
    return this
  }

  hoverAndAddToCart(index = 0) {
    cy.get('.productinfo').eq(index).find('.add-to-cart').click({ force: true })
    return this
  }

  clickContinueShopping() {
    cy.contains('Continue Shopping').click()
    return this
  }

  clickViewCartFromModal() {
    cy.get('.modal-body a').contains('View Cart').click()
    return this
  }

  filterByCategory(mainCategory, subCategory) {
    cy.get('.left-sidebar').contains(mainCategory).click()
    cy.get('.left-sidebar').contains(subCategory).click()
    return this
  }

  filterByBrand(brand) {
    cy.get('.brands-name').contains(brand).click()
    return this
  }

  verifyCategoryHeading(heading) {
    cy.get('.title.text-center').contains(heading).should('be.visible')
    return this
  }

  verifyOnDetailPage() {
    cy.url().should('include', '/product_details/')
    return this
  }

  verifyDetailInfo() {
    cy.get('.product-information h2').should('be.visible')
    cy.get('.product-information p').contains('Category').should('be.visible')
    cy.get('.product-information span span').should('be.visible')
    return this
  }

  verifyQuantityDefault() {
    cy.get('#quantity').should('have.value', '1')
    return this
  }

  verifyAddToCartVisible() {
    cy.get('button.cart').should('be.visible')
    return this
  }

  addToCartFromDetail() {
    cy.get('button.cart').click()
    return this
  }

  verifyOnCategoryPage() {
    cy.url().should('include', '/category_products/')
    return this
  }

  verifyOnBrandPage() {
    cy.url().should('include', '/brand_products/')
    return this
  }
}

module.exports = new ProductsPage()
