const loginPage = require('../support/pages/LoginPage')
const signupPage = require('../support/pages/SignupPage')
const homePage = require('../support/pages/HomePage')

describe('Authentication Flow', () => {
  let userData
  let testEmail
  const testPassword = 'Test@12345'

  before(() => {
    cy.fixture('users').then((users) => {
      userData = users.newUser
    })
  })

  describe('Login page structure', () => {
    beforeEach(() => {
      loginPage.visit()
    })

    it('displays login and signup forms', () => {
      loginPage
        .verifyLoginFormVisible()
        .verifySignupFormVisible()
    })
  })

  describe('User Registration', () => {
    it('registers a new user successfully', () => {
      testEmail = `qatest_${Date.now()}@test.com`

      loginPage.visit()
      loginPage.fillSignupName(userData.name)
      loginPage.fillSignupEmail(testEmail)
      loginPage.submitSignup()

      signupPage.verifyEnterAccountInfo()
      signupPage.fillAllDetails(userData)
      signupPage.createAccount()

      signupPage.verifyAccountCreated()
      signupPage.continueAfterCreation()

      homePage.verifyLoggedIn(userData.name)

      // Cleanup: delete the created account
      cy.deleteUserViaAPI(testEmail, userData.password)
    })

    it('shows error when registering with an existing email', () => {
      const existingEmail = `existing_${Date.now()}@test.com`

      // Create user first via API
      cy.createUserViaAPI(existingEmail, testPassword, userData)

      loginPage.visit()
      loginPage.fillSignupName(userData.name)
      loginPage.fillSignupEmail(existingEmail)
      loginPage.submitSignup()

      loginPage.verifyDuplicateEmailError()

      // Cleanup
      cy.deleteUserViaAPI(existingEmail, testPassword)
    })
  })

  describe('Login / Logout', () => {
    let sessionEmail

    before(() => {
      sessionEmail = `login_test_${Date.now()}@test.com`
      cy.fixture('users').then((users) => {
        cy.createUserViaAPI(sessionEmail, testPassword, users.newUser)
      })
    })

    after(() => {
      cy.deleteUserViaAPI(sessionEmail, testPassword)
    })

    it('logs in with valid credentials', () => {
      loginPage.visit()
      loginPage.login(sessionEmail, testPassword)
      homePage.verifySessionActive()
    })

    it('shows error with incorrect password', () => {
      loginPage.visit()
      loginPage.login(sessionEmail, 'WrongPassword!')
      loginPage.verifyLoginError()
    })

    it('shows error with non-existent email', () => {
      loginPage.visit()
      loginPage.login('nobody_exists@fake.com', 'SomePass123')
      loginPage.verifyLoginError()
    })

    it('logs out successfully', () => {
      cy.login(sessionEmail, testPassword)
      homePage.logout()
      loginPage.verifyLoginFormVisible()
    })
  })
})
