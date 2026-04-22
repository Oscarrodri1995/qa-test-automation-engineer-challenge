describe('API Tests', () => {
  const BASE = 'https://automationexercise.com/api'
  let testEmail
  const testPassword = 'Test@12345'

  // El sitio a veces devuelve JSON dentro de HTML — este helper lo extrae
  const parseBody = (body) => {
    if (typeof body === 'object') return body
    const match = body.match(/\{[\s\S]*\}/)
    return match ? JSON.parse(match[0]) : null
  }

  before(() => {
    testEmail = `api_test_${Date.now()}@test.com`
    cy.fixture('users').then((users) => {
      cy.createUserViaAPI(testEmail, testPassword, users.newUser)
    })
  })

  after(() => {
    cy.deleteUserViaAPI(testEmail, testPassword)
  })

  it('GET /api/productsList returns 200 with products', () => {
    cy.request('GET', `${BASE}/productsList`).then((res) => {
      const body = parseBody(res.body)
      expect(res.status).to.eq(200)
      expect(body.products).to.be.an('array').and.have.length.gte(1)
    })
  })

  it('GET /api/brandsList returns 200 with brands', () => {
    cy.request('GET', `${BASE}/brandsList`).then((res) => {
      const body = parseBody(res.body)
      expect(res.status).to.eq(200)
      expect(body.brands).to.be.an('array').and.have.length.gte(1)
    })
  })

  it('POST /api/verifyLogin returns 200 with valid credentials', () => {
    cy.request({
      method: 'POST',
      url: `${BASE}/verifyLogin`,
      form: true,
      body: { email: testEmail, password: testPassword },
    }).then((res) => {
      const body = parseBody(res.body)
      expect(res.status).to.eq(200)
      expect(body.responseCode).to.eq(200)
    })
  })

  it('POST /api/verifyLogin fails with invalid credentials', () => {
    cy.request({
      method: 'POST',
      url: `${BASE}/verifyLogin`,
      form: true,
      failOnStatusCode: false,
      body: { email: testEmail, password: 'WrongPass!' },
    }).then((res) => {
      const body = parseBody(res.body)
      expect(body.responseCode).to.not.eq(200)
    })
  })
})
