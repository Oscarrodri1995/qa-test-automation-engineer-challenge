const productsPage = require('../support/pages/ProductsPage')

describe('Products Flow', () => {
  let productsData

  before(() => {
    cy.fixture('products').then((data) => {
      productsData = data
    })
  })

  describe('Product listing', () => {
    beforeEach(() => {
      productsPage.visit()
    })

    it('displays all products page with items', () => {
      productsPage.verifyPageLoaded()
      productsPage.verifyProductsCount(1)
    })

    it('navigates to product detail page', () => {
      productsPage.clickViewProduct(0)
      productsPage.verifyOnDetailPage()
      productsPage.verifyDetailInfo()
    })

    it('shows quantity selector and add to cart on detail page', () => {
      productsPage.clickViewProduct(0)
      productsPage.verifyQuantityDefault()
      productsPage.verifyAddToCartVisible()
    })
  })

  describe('Product search', () => {
    beforeEach(() => {
      productsPage.visit()
    })

it('returns multiple results for a broad search term', () => {
      productsPage.searchProduct(productsData.searchTermMultiple)
      productsPage.verifySearchResultsHeading()
      productsPage.verifyProductsCount(2)
    })

    it('shows empty results for an invalid search term', () => {
      productsPage.searchProduct(productsData.searchTermInvalid)
      productsPage.verifySearchResultsHeading()
      productsPage.verifyNoProducts()
    })
  })

  describe('Category and brand filters', () => {
    beforeEach(() => {
      productsPage.visit()
    })

    it('filters products by category', () => {
      productsPage.filterByCategory(
        productsData.category.main,
        productsData.category.sub
      )
      productsPage.verifyOnCategoryPage()
      productsPage.verifyProductsCount(1)
    })

    it('filters products by brand', () => {
      productsPage.filterByBrand(productsData.brand)
      productsPage.verifyOnBrandPage()
      productsPage.verifyProductsCount(1)
    })
  })
})
