// Login via UI with session caching — reuses session across tests in same spec
Cypress.Commands.add('loginWithSession', (email, password) => {
  cy.session(
    [email, password],
    () => {
      cy.visit('/login')
      cy.get('[data-qa="login-email"]').type(email, { delay: 80 })
      cy.get('[data-qa="login-password"]').type(password, { delay: 80 })
      cy.get('[data-qa="login-button"]').click()
      cy.get('a[href="/logout"]').should('be.visible')
    },
    {
      validate() {
        cy.visit('/')
        cy.get('a[href="/logout"]').should('exist')
      },
    }
  )
})

// Login via UI (no session caching)
Cypress.Commands.add('login', (email, password) => {
  cy.visit('/login')
  cy.get('[data-qa="login-email"]').type(email, { delay: 80 })
  cy.get('[data-qa="login-password"]').type(password, { delay: 80 })
  cy.get('[data-qa="login-button"]').click()
  cy.get('a[href="/logout"]').should('be.visible')
})

// Create a user account via the REST API
Cypress.Commands.add('createUserViaAPI', (email, password, userData) => {
  cy.request({
    method: 'POST',
    url: '/api/createAccount',
    form: true,
    failOnStatusCode: false,
    body: {
      name: userData.name,
      email,
      password,
      title: userData.title || 'Mr',
      birth_date: userData.birthDay || '15',
      birth_month: userData.birthMonth || 'June',
      birth_year: userData.birthYear || '1990',
      firstname: userData.firstName,
      lastname: userData.lastName,
      company: userData.company || '',
      address1: userData.address,
      address2: userData.address2 || '',
      country: userData.country,
      zipcode: userData.zipcode,
      state: userData.state,
      city: userData.city,
      mobile_number: userData.mobile,
    },
  }).then((response) => {
    // Site may return JSON inside HTML — extract it when needed
    const raw = response.body
    const parsed = typeof raw === 'string'
      ? JSON.parse((raw.match(/\{[\s\S]*\}/) || ['{}'])[0])
      : raw
    // 201 = created, 400 = already exists (acceptable for idempotent setup)
    expect(parsed.responseCode).to.be.oneOf([201, 400])
  })
})

// Delete a user account via the REST API
Cypress.Commands.add('deleteUserViaAPI', (email, password) => {
  cy.request({
    method: 'DELETE',
    url: '/api/deleteAccount',
    form: true,
    failOnStatusCode: false,
    body: { email, password },
  })
})

// Add a product to cart via UI (by product index on /products page)
Cypress.Commands.add('addProductToCart', (productIndex = 0) => {
  cy.visit('/products')
  cy.get('.productinfo').eq(productIndex).find('.add-to-cart').click({ force: true })
  cy.contains('Continue Shopping').click()
})
